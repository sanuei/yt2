import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new Response("Unauthorized", { status: 401 });
        }

        const json = await req.json();
        const { prompt } = json;

        if (!prompt) {
            return new Response("Prompt is required", { status: 400 });
        }

        // 获取用户 API 配置
        const apiConfig = await prisma.apiConfig.findUnique({
            where: { userId: session.user.id },
        });

        // 优先使用用户自己的 Key，否则使用系统 Key
        const apiKey = apiConfig?.geminiKey || process.env.GOOGLE_GEMINI_API_KEY;

        if (!apiKey) {
            return new Response("API Key not configured", { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // 默认使用 gemini-1.5-pro，或用户配置的模型
        const modelName = apiConfig?.defaultModel || "gemini-1.5-pro";
        const model = genAI.getGenerativeModel({ model: modelName });

        // 流式生成
        const result = await model.generateContentStream(prompt);

        // 返回流式响应
        const encoder = new TextEncoder();
        const readable = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of result.stream) {
                        const text = chunk.text();
                        controller.enqueue(encoder.encode(text));
                    }
                } catch (error) {
                    console.error("Stream error:", error);
                    controller.error(error);
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(readable, {
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        });

    } catch (error) {
        console.error("AI Generation Error:", error);
        return new Response("Internal Server Error", { status: 500 });
    }
}
