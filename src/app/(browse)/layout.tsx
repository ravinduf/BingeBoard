import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { AppShell } from "@/components/app-shell/app-shell";
import { getUnauthenticatedRedirectPath } from "@/lib/auth-redirect";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function BrowseLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect(getUnauthenticatedRedirectPath());
  }

  return <AppShell>{children}</AppShell>;
}
