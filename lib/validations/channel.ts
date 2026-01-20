import * as z from "zod";

export const channelSchema = z.object({
  name: z.string().min(1, "频道名称不能为空"),
  description: z.string().optional(),
  youtubeUrl: z.string().url("请输入有效的 URL").optional().or(z.literal("")),
});

export type ChannelSchema = z.infer<typeof channelSchema>;
