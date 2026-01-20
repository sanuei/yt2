"use client";

import { useCallback, useState } from 'react';
import ReactFlow, {
    Controls,
    Background,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    Node,
    Edge,
    OnNodesChange,
    OnEdgesChange,
    OnConnect,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useRouter } from "next/navigation";
import { MindMap } from "@prisma/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/components/shared/icons";
import Link from 'next/link';
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface MindMapEditorProps {
    mindMap?: MindMap;
}

const initialNodes: Node[] = [
    {
        id: '1',
        data: { label: 'Main Idea' },
        position: { x: 250, y: 25 },
        type: 'input',
    },
];

const initialEdges: Edge[] = [];

export function MindMapEditor({ mindMap }: MindMapEditorProps) {
    const router = useRouter();
    const [nodes, setNodes] = useState<Node[]>(
        mindMap ? (mindMap.nodes as unknown as Node[]) : initialNodes
    );
    const [edges, setEdges] = useState<Edge[]>(
        mindMap ? (mindMap.edges as unknown as Edge[]) : initialEdges
    );
    const [name, setName] = useState(mindMap?.name || "Untitled Mind Map");
    const [isSaving, setIsSaving] = useState(false);

    const onNodesChange: OnNodesChange = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        [],
    );
    const onEdgesChange: OnEdgesChange = useCallback(
        (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        [],
    );
    const onConnect: OnConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [],
    );

    async function onSave() {
        setIsSaving(true);

        // Prepare data
        const data = {
            name,
            nodes,
            edges,
        };

        try {
            if (!mindMap) {
                const response = await fetch("/api/mindmaps", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });

                if (!response.ok) throw new Error("Failed to create");

                const newMindMap = await response.json();
                toast.success("Mind Map created!");
                router.push(`/dashboard/mindmaps/${newMindMap.id}`);
            } else {
                const response = await fetch(`/api/mindmaps/${mindMap.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });

                if (!response.ok) throw new Error("Failed to save");

                toast.success("Mind Map saved!");
                router.refresh();
            }
        } catch (error) {
            toast.error("Something went wrong.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div className="h-[calc(100vh-10rem)] w-full flex flex-col gap-4">
            <div className="flex w-full items-center justify-between">
                <div className="flex items-center space-x-10">
                    <Link
                        href="/dashboard/mindmaps"
                        className={cn(buttonVariants({ variant: "ghost" }))}
                    >
                        <>
                            <Icons.chevronLeft className="mr-2 h-4 w-4" />
                            Back
                        </>
                    </Link>
                    <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-[300px]"
                        placeholder="Mind Map Name"
                    />
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={onSave} disabled={isSaving}>
                        {isSaving && (
                            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        <span>Save</span>
                    </Button>
                </div>
            </div>

            <div className="flex-1 w-full border rounded-md shadow-sm">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    fitView
                >
                    <Background />
                    <Controls />
                </ReactFlow>
            </div>
        </div>
    );
}
