import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { ScriptEditor } from "@/components/editor/script-editor";
import { DashboardHeader } from "@/components/dashboard/header";

interface EditorPageProps {
    params: { scriptId: string };
}
// Note: Next.js dynamic routes params are [id], so props.params.id not scriptId unless folder is [scriptId]
// My folder is [id], so params.id
// But wait, the function takes `params`. 
// Let's check the folder structure again. `app/(protected)/dashboard/scripts/[id]/page.tsx`
// So it is `params.id`.

export default async function EditorPage({ params }: { params: { id: string } }) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const script = await prisma.script.findUnique({
        where: {
            id: params.id,
            userId: user.id,
        },
    });

    if (!script) {
        notFound();
    }

    const channels = await prisma.channel.findMany({
        where: { userId: user.id },
        select: { id: true, name: true },
    });

    return (
        <ScriptEditor script={script} channels={channels} />
    );
}
