import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { categorySchema } from "@/lib/validations/category";

export async function GET(req: Request) {
    try {
        const session = await auth();
        // 允许非登录用户访问分类（如果需要）或者仅允许登录用户
        // 这里我们仅允许登录用户获取分类，如果是全局分类需调整
        // 假设分类是全局的或者用户自定义的? 
        // Schema 中 Category 没有 userId，所以这是一个全局分类或者需要关联 userId
        // 检查 schema... schema 中 Category 没有 userId。这说明分类是系统的。

        // 如果是系统分类，或许允许所有人访问
        const categories = await prisma.category.findMany({
            orderBy: { name: "asc" },
        });

        return NextResponse.json(categories);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            // 只有管理员可以创建分类? 这里暂时允许登录用户
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // 检查是否为管理员
        if (session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const json = await req.json();
        const body = categorySchema.parse(json);

        const category = await prisma.category.create({
            data: {
                name: body.name,
                color: body.color,
            },
        });

        return NextResponse.json(category, { status: 201 });
    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
