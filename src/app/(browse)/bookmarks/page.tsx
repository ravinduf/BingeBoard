import type { Metadata } from "next";

import { getShows } from "@/lib/shows";

import { BookmarksCatalog } from "./bookmarks-catalog";

export const instant = false;

export const metadata: Metadata = {
  title: "Bookmarked | BingeBoard",
};

export default function BookmarksPage() {
  return <BookmarksCatalog shows={getShows()} />;
}
