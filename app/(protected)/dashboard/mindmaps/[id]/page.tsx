import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { MindMapEditor } from "@/components/mindmap/mindmap-editor";
import { DashboardHeader } from "@/components/dashboard/header";

export default async function MindMapEditorPage({ params }: { params: { id: string } }) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const mindMap = await prisma.mindMap.findUnique({
        where: {
            id: params.id,
            userId: user.id,
        },
    });

    if (!mindMap) {
        notFound();
    }

    return (
        <>
            <div className="mb-4">
                <DashboardHeader heading="Edit Mind Map" />
            </div>
            <MindMapEditor mindMap={mindMap} />
        </>
    );
}
