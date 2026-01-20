import Link from "next/link";
import { MindMap } from "@prisma/client";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/shared/icons";

interface MindMapItemProps {
    mindMap: MindMap;
}

export function MindMapItem({ mindMap }: MindMapItemProps) {
    return (
        <Link href={`/dashboard/mindmaps/${mindMap.id}`}>
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-semibold truncate w-[200px]">
                        {mindMap.name}
                    </CardTitle>
                    <Icons.logo className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                        <div>Updated {formatDate(mindMap.updatedAt.toDateString())}</div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
