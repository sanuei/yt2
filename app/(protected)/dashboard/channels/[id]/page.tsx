import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/db";
import { DashboardHeader } from "@/components/dashboard/header";
import { ChannelOperations } from "@/components/dashboard/channel-operations";
import { ScriptItem } from "@/components/dashboard/script-item";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import Link from "next/link";

interface ChannelPageProps {
    params: {
        id: string;
    };
}

export default async function ChannelPage({ params }: ChannelPageProps) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    const channel = await prisma.channel.findUnique({
        where: {
            id: params.id,
            userId: user.id,
        },
        include: {
            scripts: {
                orderBy: { updatedAt: "desc" },
            },
        },
    });

    if (!channel) {
        notFound();
    }

    return (
        <>
            <DashboardHeader heading={channel.name} text={channel.description || ""}>
                <ChannelOperations channel={{ id: channel.id, name: channel.name }} />
            </DashboardHeader>

            <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold tracking-tight">Scripts</h2>
                    <Link href={`/dashboard/scripts/new?channelId=${channel.id}`}>
                        <Button size="sm">
                            <Icons.add className="mr-2 h-4 w-4" />
                            New Script
                        </Button>
                    </Link>
                </div>

                {channel.scripts.length ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {channel.scripts.map((script) => (
                            <ScriptItem key={script.id} script={script} />
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center animate-in fade-in-50">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                            <Icons.post className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h2 className="mt-6 text-xl font-semibold">No scripts created</h2>
                        <p className="mb-8 mt-2 text-center text-sm font-normal leading-6 text-muted-foreground max-w-sm">
                            You haven&apos;t created any scripts for this channel yet.
                        </p>
                        <Link href={`/dashboard/scripts/new?channelId=${channel.id}`}>
                            <Button>
                                <Icons.add className="mr-2 h-4 w-4" />
                                Create Script
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
