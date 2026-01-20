import * as z from "zod";

export const apiConfigSchema = z.object({
    geminiKey: z.string().optional().or(z.literal("")),
    defaultModel: z.string().default("gemini-1.5-pro"),
});

export type ApiConfigSchema = z.infer<typeof apiConfigSchema>;
