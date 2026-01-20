import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { apiConfigSchema } from "@/lib/validations/api-config";

export async function GET(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const apiConfig = await prisma.apiConfig.findUnique({
            where: { userId: session.user.id },
        });

        return NextResponse.json(apiConfig || {});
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
        const body = apiConfigSchema.parse(json);

        const apiConfig = await prisma.apiConfig.upsert({
            where: { userId: session.user.id },
            update: {
                geminiKey: body.geminiKey,
                defaultModel: body.defaultModel || "gemini-1.5-pro",
            },
            create: {
                userId: session.user.id,
                geminiKey: body.geminiKey,
                defaultModel: body.defaultModel || "gemini-1.5-pro",
            },
        });

        return NextResponse.json(apiConfig);
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
