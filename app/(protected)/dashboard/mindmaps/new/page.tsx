import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { MindMapEditor } from "@/components/mindmap/mindmap-editor";
import { DashboardHeader } from "@/components/dashboard/header";

export default async function NewMindMapPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <>
            <div className="mb-4">
                <DashboardHeader heading="Create Mind Map" />
            </div>
            <MindMapEditor />
        </>
    );
}
