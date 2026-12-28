"use client";

import { Provider, useAtomValue, useSetAtom } from "jotai";
import { useHydrateAtoms } from "jotai/utils";
import type { ReactNode } from "react";

import { bookmarkedIdsAtom, toggleBookmarkAtom } from "@/lib/bookmark-atoms";

function HydrateBookmarks({
  initialBookmarkedIds,
  children,
}: {
  initialBookmarkedIds: string[];
  children: ReactNode;
}) {
  useHydrateAtoms([[bookmarkedIdsAtom, new Set(initialBookmarkedIds)]]);

  return children;
}

export function BookmarkProvider({
  initialBookmarkedIds,
  children,
}: {
  initialBookmarkedIds: string[];
  children: ReactNode;
}) {
  return (
    <Provider>
      <HydrateBookmarks initialBookmarkedIds={initialBookmarkedIds}>
        {children}
      </HydrateBookmarks>
    </Provider>
  );
}

export function useBookmarks() {
  const bookmarkedIds = useAtomValue(bookmarkedIdsAtom);
  const toggleBookmark = useSetAtom(toggleBookmarkAtom);

  return { bookmarkedIds, toggleBookmark };
}
