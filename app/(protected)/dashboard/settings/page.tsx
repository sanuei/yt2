import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import { DeleteAccountSection } from "@/components/dashboard/delete-account";
import { DashboardHeader } from "@/components/dashboard/header";
import { UserNameForm } from "@/components/forms/user-name-form";
import { UserRoleForm } from "@/components/forms/user-role-form";
import { ApiConfigForm } from "@/components/forms/api-config-form";
import { prisma } from "@/lib/db";

export const metadata = constructMetadata({
  title: "Settings – YoutubePlanner",
  description: "Configure your account and website settings.",
});

export default async function SettingsPage() {
  const user = await getCurrentUser();

  if (!user?.id) redirect("/login");

  const apiConfig = await prisma.apiConfig.findUnique({
    where: { userId: user.id },
  });

  return (
    <>
      <DashboardHeader
        heading="Settings"
        text="Manage account and website settings."
      />
      <div className="divide-y divide-muted pb-10">
        <UserNameForm user={{ id: user.id, name: user.name || "" }} />
        <UserRoleForm user={{ id: user.id, role: user.role }} />
        <ApiConfigForm apiConfig={apiConfig || {}} />
        <DeleteAccountSection />
      </div>
    </>
  );
}
