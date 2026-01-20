import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/header";
import { EmptyPlaceholder } from "@/components/shared/empty-placeholder";
import { CreateChannelModal } from "@/components/modals/create-channel-modal";
import { ChannelItem } from "@/components/dashboard/channel-item";
import { prisma } from "@/lib/db";
import { Icons } from "@/components/shared/icons";

export const metadata = constructMetadata({
    title: "Channels – YoutubePlanner",
    description: "Manage your YouTube channels.",
});

export default async function ChannelsPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const channels = await prisma.channel.findMany({
        where: { userId: user.id },
        include: {
            _count: {
                select: { scripts: true },
            },
        },
        orderBy: { updatedAt: "desc" },
    });

    return (
        <>
            <DashboardHeader heading="Channels" text="Manage your YouTube channels.">
                <CreateChannelModal>
                    <Button>
                        <Icons.add className="mr-2 h-4 w-4" />
                        Add Channel
                    </Button>
                </CreateChannelModal>
            </DashboardHeader>

            {channels.length ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {channels.map((channel) => (
                        <ChannelItem key={channel.id} channel={channel} />
                    ))}
                </div>
            ) : (
                <EmptyPlaceholder>
                    <EmptyPlaceholder.Icon name="laptop" />
                    <EmptyPlaceholder.Title>No channels created</EmptyPlaceholder.Title>
                    <EmptyPlaceholder.Description>
                        You don&apos;t have any channels yet. Start by creating one.
                    </EmptyPlaceholder.Description>
                    <CreateChannelModal>
                        <Button>Add Channel</Button>
                    </CreateChannelModal>
                </EmptyPlaceholder>
            )}
        </>
    );
}
