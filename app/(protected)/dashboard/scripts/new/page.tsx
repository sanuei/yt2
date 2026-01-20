import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { ScriptEditor } from "@/components/editor/script-editor";
import { DashboardHeader } from "@/components/dashboard/header";

export default async function NewScriptPage({
    searchParams
}: {
    searchParams: { channelId?: string }
}) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const channels = await prisma.channel.findMany({
        where: { userId: user.id },
        select: { id: true, name: true },
    });

    // 如果有 channelId 参数，可以传递给 editor 作为默认值
    // 目前 ScriptEditor 会默认选第一个，或者我在 Component 里处理
    // 这里可以构建一个 initialData 以后优化

    return (
        <>
            <div className="mb-8">
                <DashboardHeader heading="Create Script" text="Create a new video script." />
            </div>
            <ScriptEditor channels={channels} />
        </>
    );
}
