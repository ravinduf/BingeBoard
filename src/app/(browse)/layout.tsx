import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { AppShell } from "@/components/app-shell/app-shell";
import { BookmarkProvider } from "@/components/app-shell/bookmark-provider";
import { getUnauthenticatedRedirectPath } from "@/lib/auth-redirect";
import { getSession } from "@/lib/session";
import { getInitialBookmarkIds, getShows } from "@/lib/shows";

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

  return (
    <BookmarkProvider
      initialBookmarkedIds={[...getInitialBookmarkIds(getShows())]}
    >
      <AppShell>{children}</AppShell>
    </BookmarkProvider>
  );
}
