"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import TextareaAutosize from "react-textarea-autosize";
import { zodResolver } from "@hookform/resolvers/zod";
import { Channel, Script, ScriptStatus } from "@prisma/client";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Icons } from "@/components/shared/icons";
import { scriptSchema } from "@/lib/validations/script";

interface ScriptEditorProps {
    script?: Script;
    channels: Pick<Channel, "id" | "name">[];
}

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type FormData = z.infer<typeof scriptSchema>;

export function ScriptEditor({ script, channels }: ScriptEditorProps) {
    const router = useRouter();
    const [isSaving, setIsSaving] = React.useState(false);
    const [isGenerating, setIsGenerating] = React.useState(false);

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(scriptSchema),
        defaultValues: {
            title: script?.title || "",
            content: script?.content || "",
            status: script?.status || "DRAFT",
            difficulty: script?.difficulty || 1,
            channelId: script?.channelId || (channels.length > 0 ? channels[0].id : ""),
        },
    });

    // Watch content for AI generation context
    const content = watch("content");
    const title = watch("title");

    async function onSubmit(data: FormData) {
        setIsSaving(true);

        // 如果是新建
        if (!script) {
            const response = await fetch("/api/scripts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            setIsSaving(false);

            if (!response.ok) {
                return toast.error("Something went wrong. Please try again.");
            }

            const newScript = await response.json();
            toast.success("Script created successfully.");
            router.refresh();
            router.push(`/dashboard/scripts/${newScript.id}`);
            return;
        }

        // 如果是更新
        const response = await fetch(`/api/scripts/${script.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        setIsSaving(false);

        if (!response.ok) {
            return toast.error("Something went wrong. Please try again.");
        }

        toast.success("Script saved successfully.");
        router.refresh();
    }

    async function onGenerateAI() {
        if (!title) {
            return toast.error("Please enter a title first to generate content.");
        }

        setIsGenerating(true);
        try {
            const response = await fetch("/api/ai/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: `Write a video script for YouTube about "${title}". \n\nExisting content: ${content}`,
                }),
            });

            if (!response.ok) throw new Error("AI Generation failed");

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) throw new Error("No reader");

            let generatedText = content || "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                const text = decoder.decode(value);
                generatedText += text;
                setValue("content", generatedText);
            }

        } catch (error) {
            toast.error("Failed to generate content.");
        } finally {
            setIsGenerating(false);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid w-full gap-10">
                <div className="flex w-full items-center justify-between">
                    <div className="flex items-center space-x-10">
                        <Link
                            href="/dashboard/scripts"
                            className={cn(buttonVariants({ variant: "ghost" }))}
                        >
                            <>
                                <Icons.chevronLeft className="mr-2 h-4 w-4" />
                                Back
                            </>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            {script ? "Edit Script" : "New Script"}
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onGenerateAI}
                            disabled={isGenerating || isSaving}
                        >
                            {isGenerating ? (
                                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Icons.logo className="mr-2 h-4 w-4" />
                            )}
                            AI Auto-Write
                        </Button>
                        <Button type="submit" disabled={isSaving}>
                            {isSaving && (
                                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            <span>Save</span>
                        </Button>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 md:col-span-8 space-y-4">
                        <TextareaAutosize
                            {...register("title")}
                            autoFocus
                            id="title"
                            defaultValue={script?.title}
                            placeholder="Script Title"
                            className="w-full resize-none appearance-none overflow-hidden bg-transparent text-5xl font-bold focus:outline-none"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm">{errors.title.message}</p>
                        )}
                        <TextareaAutosize
                            {...register("content")}
                            id="content"
                            defaultValue={script?.content}
                            placeholder="Write your script here..."
                            className="w-full resize-none appearance-none overflow-hidden bg-transparent text-lg focus:outline-none min-h-[500px]"
                        />
                    </div>
                    <div className="col-span-12 md:col-span-4 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Channel</label>
                            <Select
                                onValueChange={(val) => setValue("channelId", val)}
                                defaultValue={watch("channelId")}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Channel" />
                                </SelectTrigger>
                                <SelectContent>
                                    {channels.map((channel) => (
                                        <SelectItem key={channel.id} value={channel.id}>
                                            {channel.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Status</label>
                            <Select
                                onValueChange={(val) => setValue("status", val as ScriptStatus)}
                                defaultValue={watch("status")}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="DRAFT">Draft</SelectItem>
                                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                    <SelectItem value="REVIEW">Review</SelectItem>
                                    <SelectItem value="COMPLETED">Completed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Difficulty (1-5)</label>
                            <Input
                                type="number"
                                min={1}
                                max={5}
                                {...register("difficulty", { valueAsNumber: true })}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
import Link from "next/link";
