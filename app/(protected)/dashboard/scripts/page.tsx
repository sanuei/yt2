import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import { DashboardHeader } from "@/components/dashboard/header";
import { EmptyPlaceholder } from "@/components/shared/empty-placeholder";
import { ScriptItem } from "@/components/dashboard/script-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { CreateChannelModal } from "@/components/modals/create-channel-modal";

export const metadata = constructMetadata({
    title: "Scripts – YoutubePlanner",
    description: "Manage your video scripts.",
});

export default async function ScriptsPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const scripts = await prisma.script.findMany({
        where: { userId: user.id },
        include: {
            channel: true,
            category: true,
        },
        orderBy: { updatedAt: "desc" },
    });

    const channelsCount = await prisma.channel.count({
        where: { userId: user.id },
    });

    return (
        <>
            <DashboardHeader heading="Scripts" text="Manage your video scripts.">
                {channelsCount > 0 ? (
                    <Link href="/dashboard/scripts/new">
                        <Button>
                            <Icons.add className="mr-2 h-4 w-4" />
                            New Script
                        </Button>
                    </Link>
                ) : (
                    <CreateChannelModal>
                        <Button variant="outline">
                            Create Channel First
                        </Button>
                    </CreateChannelModal>
                )}
            </DashboardHeader>

            {scripts.length ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {scripts.map((script) => (
                        <ScriptItem key={script.id} script={script} />
                    ))}
                </div>
            ) : (
                <EmptyPlaceholder>
                    <EmptyPlaceholder.Icon name="post" />
                    <EmptyPlaceholder.Title>No scripts created</EmptyPlaceholder.Title>
                    <EmptyPlaceholder.Description>
                        You don&apos;t have any scripts yet. Start by creating one.
                    </EmptyPlaceholder.Description>
                    {channelsCount > 0 ? (
                        <Link href="/dashboard/scripts/new">
                            <Button>New Script</Button>
                        </Link>
                    ) : (
                        <CreateChannelModal>
                            <Button>Create Channel First</Button>
                        </CreateChannelModal>
                    )}
                </EmptyPlaceholder>
            )}
        </>
    );
}
