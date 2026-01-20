import * as z from "zod";
import { ScriptStatus } from "@prisma/client";

export const scriptSchema = z.object({
    title: z.string().min(1, "脚本标题不能为空"),
    content: z.string().optional().or(z.literal("")),
    status: z.nativeEnum(ScriptStatus).optional(),
    difficulty: z.number().min(1).max(5).optional(),
    publishDate: z.string().datetime().optional().nullable(),
    channelId: z.string().min(1, "必须选择一个频道"),
    categoryId: z.string().optional().nullable(),
});

export type ScriptSchema = z.infer<typeof scriptSchema>;
