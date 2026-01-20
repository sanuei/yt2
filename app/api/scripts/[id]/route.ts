import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { scriptSchema } from "@/lib/validations/script";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const script = await prisma.script.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            },
            include: {
                channel: true,
                category: true
            }
        });

        if (!script) {
            return NextResponse.json({ error: "Script not found" }, { status: 404 });
        }

        return NextResponse.json(script);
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
        const body = scriptSchema.parse(json);

        const existingScript = await prisma.script.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingScript) {
            return NextResponse.json({ error: "Script not found" }, { status: 404 });
        }

        const script = await prisma.script.update({
            where: { id: params.id },
            data: {
                title: body.title,
                content: body.content !== undefined ? body.content : undefined,
                status: body.status,
                difficulty: body.difficulty,
                publishDate: body.publishDate ? new Date(body.publishDate) : (body.publishDate === null ? null : undefined),
                channelId: body.channelId,
                categoryId: body.categoryId,
            },
        });

        return NextResponse.json(script);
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

        const existingScript = await prisma.script.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingScript) {
            return NextResponse.json({ error: "Script not found" }, { status: 404 });
        }

        await prisma.script.delete({
            where: { id: params.id },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
