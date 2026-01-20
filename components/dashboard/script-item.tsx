import Link from "next/link";
import { Script } from "@prisma/client";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/shared/icons";

interface ScriptItemProps {
    script: Script;
}

export function ScriptItem({ script }: ScriptItemProps) {
    return (
        <Link href={`/dashboard/scripts/${script.id}`}>
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-semibold truncate w-[200px]">
                        {script.title}
                    </CardTitle>
                    <ScriptStatusBadge status={script.status} />
                </CardHeader>
                <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center">
                            <Icons.media className="mr-1 h-3 w-3" />
                            {script.difficulty} / 5
                        </div>
                        <div>Updated {formatDate(script.updatedAt.toDateString())}</div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}

function ScriptStatusBadge({ status }: { status: string }) {
    let variant: "default" | "secondary" | "destructive" | "outline" = "outline";

    switch (status) {
        case "COMPLETED":
            variant = "default";
            break;
        case "IN_PROGRESS":
            variant = "secondary";
            break;
        case "REVIEW":
            variant = "destructive"; // Using destructive as a distinct color
            break;
        default:
            variant = "outline";
    }

    return <Badge variant={variant}>{status}</Badge>;
}
