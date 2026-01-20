import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { scriptSchema } from "@/lib/validations/script";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const channelId = searchParams.get("channelId");
        const status = searchParams.get("status");

        const scripts = await prisma.script.findMany({
            where: {
                userId: session.user.id,
                ...(channelId ? { channelId } : {}),
                ...(status ? { status: status as any } : {}),
            },
            include: {
                channel: {
                    select: { name: true }
                },
                category: {
                    select: { name: true, color: true }
                }
            },
            orderBy: { updatedAt: "desc" },
        });

        return NextResponse.json(scripts);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const json = await req.json();
        const body = scriptSchema.parse(json);

        const script = await prisma.script.create({
            data: {
                title: body.title,
                content: body.content || "",
                status: body.status || "DRAFT",
                difficulty: body.difficulty || 1,
                publishDate: body.publishDate ? new Date(body.publishDate) : null,
                channelId: body.channelId,
                categoryId: body.categoryId || null,
                userId: session.user.id,
            },
        });

        return NextResponse.json(script, { status: 201 });
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
