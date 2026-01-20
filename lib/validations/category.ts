import * as z from "zod";

export const categorySchema = z.object({
    name: z.string().min(1, "分类名称不能为空"),
    color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "无效的颜色代码").default("#3B82F6"),
});

export type CategorySchema = z.infer<typeof categorySchema>;
