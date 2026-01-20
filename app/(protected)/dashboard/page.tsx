import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Icons } from "@/components/shared/icons";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Dashboard – YoutubePlanner",
  description: "Manage your channels, scripts and mindmaps.",
});

export default async function DashboardPage() {
  const user = await getCurrentUser();

  return (
    <>
      <DashboardHeader
        heading="Dashboard"
        text={`Welcome back, ${user?.name || "User"}!`}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/dashboard/channels">
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Channels</CardTitle>
              <Icons.laptop className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Manage Channels</div>
              <p className="text-xs text-muted-foreground">
                Connect and manage your YouTube channels
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/scripts">
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scripts</CardTitle>
              <Icons.post className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Video Scripts</div>
              <p className="text-xs text-muted-foreground">
                Write and organize your video content
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/mindmaps">
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mind Maps</CardTitle>
              <Icons.logo className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Brainstorming</div>
              <p className="text-xs text-muted-foreground">
                Visualize ideas with React Flow
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </>
  );
}
