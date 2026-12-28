"use client";

import { useBookmarks } from "@/components/app-shell/bookmark-provider";
import { SearchBar } from "@/components/app-shell/search-bar";
import { SubTileCard } from "@/components/tile-card/sub-tile-card";
import type { Show } from "@/lib/shows";

export function TvSeriesCatalog({ shows }: { shows: Show[] }) {
  const { bookmarkedIds, toggleBookmark } = useBookmarks();

  return (
    <>
      <SearchBar label="Search for TV series" />
      <section className="mt-6 md:mt-8" aria-labelledby="tv-series-heading">
        <h1
          id="tv-series-heading"
          className="text-[20px] leading-[1.25] font-light tracking-[-0.3px] text-foreground md:text-[32px] md:tracking-[-0.5px]"
        >
          TV Series
        </h1>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:mt-6 md:grid-cols-3 md:gap-x-7 md:gap-y-6 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8">
          {shows.map((show) => (
            <SubTileCard
              key={show.id}
              show={show}
              bookmarked={bookmarkedIds.has(show.id)}
              onBookmarkChange={() => toggleBookmark(show.id)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
