import { atom } from "jotai";

import { toggleBookmarkIds } from "@/lib/shows";

export const bookmarkedIdsAtom = atom<Set<string>>(new Set<string>());

export const toggleBookmarkAtom = atom(null, (get, set, id: string) => {
  set(bookmarkedIdsAtom, toggleBookmarkIds(get(bookmarkedIdsAtom), id));
});
