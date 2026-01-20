import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { mindMapSchema } from "@/lib/validations/mindmap";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const mindMap = await prisma.mindMap.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!mindMap) {
            return NextResponse.json({ error: "MindMap not found" }, { status: 404 });
        }

        return NextResponse.json(mindMap);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const json = await req.json();
        const body = mindMapSchema.parse(json);

        const existingMindMap = await prisma.mindMap.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingMindMap) {
            return NextResponse.json({ error: "MindMap not found" }, { status: 404 });
        }

        const mindMap = await prisma.mindMap.update({
            where: { id: params.id },
            data: {
                name: body.name,
                nodes: body.nodes as any,
                edges: body.edges as any,
                scriptId: body.scriptId,
            },
        });

        return NextResponse.json(mindMap);
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const existingMindMap = await prisma.mindMap.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingMindMap) {
            return NextResponse.json({ error: "MindMap not found" }, { status: 404 });
        }

        await prisma.mindMap.delete({
            where: { id: params.id },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
