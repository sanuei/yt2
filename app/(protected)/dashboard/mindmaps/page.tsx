import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import { DashboardHeader } from "@/components/dashboard/header";
import { EmptyPlaceholder } from "@/components/shared/empty-placeholder";
import { MindMapItem } from "@/components/dashboard/mindmap-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { prisma } from "@/lib/db";
import Link from "next/link";

// I'll need to create CreateMindMapModal later or now.
// For now I'll use a direct link to /new if modal is too much work, but consistency is good.
// Let's use /dashboard/mindmaps/new page instead of modal for creation to simplify if needed, 
// OR create the modal.
// The task plan said "MindMap Editor", so maybe creation is just "New MindMap" -> Editor with empty state.
// So I will link to /dashboard/mindmaps/new.

export const metadata = constructMetadata({
    title: "Mind Maps – YoutubePlanner",
    description: "Visualize your ideas.",
});

export default async function MindMapsPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const mindMaps = await prisma.mindMap.findMany({
        where: { userId: user.id },
        orderBy: { updatedAt: "desc" },
    });

    return (
        <>
            <DashboardHeader heading="Mind Maps" text="Visualize your ideas.">
                <Link href="/dashboard/mindmaps/new">
                    <Button>
                        <Icons.add className="mr-2 h-4 w-4" />
                        New Mind Map
                    </Button>
                </Link>
            </DashboardHeader>

            {mindMaps.length ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {mindMaps.map((mindMap) => (
                        <MindMapItem key={mindMap.id} mindMap={mindMap} />
                    ))}
                </div>
            ) : (
                <EmptyPlaceholder>
                    <EmptyPlaceholder.Icon name="logo" />
                    <EmptyPlaceholder.Title>No mind maps created</EmptyPlaceholder.Title>
                    <EmptyPlaceholder.Description>
                        You don&apos;t have any mind maps yet. Start by creating one.
                    </EmptyPlaceholder.Description>
                    <Link href="/dashboard/mindmaps/new">
                        <Button>New Mind Map</Button>
                    </Link>
                </EmptyPlaceholder>
            )}
        </>
    );
}
