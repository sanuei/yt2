import Link from "next/link";
import { Channel } from "@prisma/client";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/shared/icons";

interface ChannelItemProps {
    channel: Channel & {
        _count: {
            scripts: number;
        };
    };
}

export function ChannelItem({ channel }: ChannelItemProps) {
    return (
        <Link href={`/dashboard/channels/${channel.id}`}>
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-semibold truncate w-[200px]">
                        {channel.name}
                    </CardTitle>
                    {channel.youtubeUrl && (
                        <a
                            href={channel.youtubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Icons.laptop className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                        </a>
                    )}
                </CardHeader>
                <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center">
                            <Icons.post className="mr-1 h-3 w-3" />
                            {channel._count.scripts} Scripts
                        </div>
                        <div>Updated {formatDate(channel.updatedAt.toDateString())}</div>
                    </div>
                    {channel.description && (
                        <p className="mt-4 text-sm text-muted-foreground line-clamp-2">
                            {channel.description}
                        </p>
                    )}
                </CardContent>
            </Card>
        </Link>
    );
}
