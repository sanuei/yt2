import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { channelSchema } from "@/lib/validations/channel";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const channel = await prisma.channel.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            },
            include: {
                scripts: {
                    orderBy: { createdAt: "desc" },
                    take: 5
                }
            }
        });

        if (!channel) {
            return NextResponse.json({ error: "Channel not found" }, { status: 404 });
        }

        return NextResponse.json(channel);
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
        const body = channelSchema.parse(json);

        const existingChannel = await prisma.channel.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingChannel) {
            return NextResponse.json({ error: "Channel not found" }, { status: 404 });
        }

        const channel = await prisma.channel.update({
            where: { id: params.id },
            data: {
                name: body.name,
                description: body.description,
                youtubeUrl: body.youtubeUrl || null,
            },
        });

        return NextResponse.json(channel);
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

        const existingChannel = await prisma.channel.findUnique({
            where: {
                id: params.id,
                userId: session.user.id
            }
        });

        if (!existingChannel) {
            return NextResponse.json({ error: "Channel not found" }, { status: 404 });
        }

        await prisma.channel.delete({
            where: { id: params.id },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
