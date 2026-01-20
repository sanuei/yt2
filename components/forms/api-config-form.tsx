"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ApiConfig } from "@prisma/client";

import { apiConfigSchema, ApiConfigSchema } from "@/lib/validations/api-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionColumns } from "@/components/dashboard/section-columns";
import { Icons } from "@/components/shared/icons";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface ApiConfigFormProps {
    apiConfig: Partial<ApiConfig>;
}

export function ApiConfigForm({ apiConfig }: ApiConfigFormProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const {
        handleSubmit,
        register,
        setValue,
        watch,
        formState: { errors, isDirty },
    } = useForm<ApiConfigSchema>({
        resolver: zodResolver(apiConfigSchema),
        defaultValues: {
            geminiKey: apiConfig?.geminiKey || "",
            defaultModel: apiConfig?.defaultModel || "gemini-1.5-pro",
        },
    });

    const onSubmit = handleSubmit((data) => {
        startTransition(async () => {
            try {
                const response = await fetch("/api/api-config", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });

                if (!response.ok) {
                    throw new Error("Failed to update");
                }

                toast.success("API configuration updated.");
                router.refresh();
            } catch (error) {
                toast.error("Something went wrong.", {
                    description: "Your configuration was not updated. Please try again.",
                });
            }
        });
    });

    return (
        <form onSubmit={onSubmit}>
            <SectionColumns
                title="AI Configuration"
                description="Configure Google Gemini API key for AI generation features."
            >
                <div className="flex w-full flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="geminiKey">Gemini API Key</Label>
                        <Input
                            id="geminiKey"
                            type="password"
                            placeholder="Enter your Google Gemini API Key"
                            {...register("geminiKey")}
                        />
                        <p className="text-[13px] text-muted-foreground">
                            Leave empty to use the system default key (if available).
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="defaultModel">Default Model</Label>
                        <Select
                            onValueChange={(val) => setValue("defaultModel", val)}
                            defaultValue={watch("defaultModel")}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Model" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro</SelectItem>
                                <SelectItem value="gemini-1.5-flash">Gemini 1.5 Flash</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            variant={isDirty ? "default" : "disable"}
                            disabled={isPending || !isDirty}
                            className="w-[67px] shrink-0 px-0 sm:w-[130px]"
                        >
                            {isPending ? (
                                <Icons.spinner className="size-4 animate-spin" />
                            ) : (
                                <p>
                                    Save
                                    <span className="hidden sm:inline-flex">&nbsp;Changes</span>
                                </p>
                            )}
                        </Button>
                    </div>
                </div>
            </SectionColumns>
        </form>
    );
}
