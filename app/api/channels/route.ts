import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { channelSchema } from "@/lib/validations/channel";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const channels = await prisma.channel.findMany({
            where: { userId: session.user.id },
            include: {
                _count: {
                    select: { scripts: true }
                }
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(channels);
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
        const body = channelSchema.parse(json);

        const channel = await prisma.channel.create({
            data: {
                name: body.name,
                description: body.description,
                youtubeUrl: body.youtubeUrl || null,
                userId: session.user.id,
            },
        });

        return NextResponse.json(channel, { status: 201 });
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
