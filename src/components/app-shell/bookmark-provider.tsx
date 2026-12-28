"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { toggleBookmarkIds } from "@/lib/shows";

type BookmarkContextValue = {
  bookmarkedIds: Set<string>;
  toggleBookmark: (id: string) => void;
};

const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({
  initialBookmarkedIds,
  children,
}: {
  initialBookmarkedIds: string[];
  children: ReactNode;
}) {
  const [bookmarkedIds, setBookmarkedIds] = useState(
    () => new Set(initialBookmarkedIds),
  );

  const toggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((current) => toggleBookmarkIds(current, id));
  }, []);

  const value = useMemo(
    () => ({ bookmarkedIds, toggleBookmark }),
    [bookmarkedIds, toggleBookmark],
  );

  return (
    <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);

  if (!context) {
    throw new Error("useBookmarks must be used within BookmarkProvider");
  }

  return context;
}
