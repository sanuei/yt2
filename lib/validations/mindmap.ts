import * as z from "zod";

// React Flow Node & Edge schema (simplified)
const nodeSchema = z.object({
    id: z.string(),
    type: z.string().optional(),
    position: z.object({
        x: z.number(),
        y: z.number(),
    }),
    data: z.record(z.any()),
    style: z.record(z.any()).optional(),
    parentId: z.string().optional(),
    extent: z.string().optional(),
}).passthrough();

const edgeSchema = z.object({
    id: z.string(),
    source: z.string(),
    target: z.string(),
    type: z.string().optional(),
    animated: z.boolean().optional(),
    label: z.string().optional(),
    style: z.record(z.any()).optional(),
    data: z.record(z.any()).optional(),
}).passthrough();

export const mindMapSchema = z.object({
    name: z.string().min(1, "名称不能为空"),
    nodes: z.array(nodeSchema).or(z.object({})).default([]),
    edges: z.array(edgeSchema).or(z.object({})).default([]),
    scriptId: z.string().optional().nullable(),
});

export type MindMapSchema = z.infer<typeof mindMapSchema>;
