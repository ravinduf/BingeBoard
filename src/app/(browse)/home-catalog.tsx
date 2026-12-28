"use client";

import { useMemo, useState } from "react";

import { SearchBar } from "@/components/app-shell/search-bar";
import { MainTileCard } from "@/components/tile-card/main-tile-card";
import { SubTileCard } from "@/components/tile-card/sub-tile-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  getInitialBookmarkIds,
  splitHomeShows,
  toggleBookmarkIds,
  type Show,
} from "@/lib/shows";

export function HomeCatalog({ shows }: { shows: Show[] }) {
  const { trending, recommended } = useMemo(() => splitHomeShows(shows), [shows]);
  const [bookmarkedIds, setBookmarkedIds] = useState(() =>
    getInitialBookmarkIds(shows),
  );

  function handleBookmarkChange(id: string) {
    setBookmarkedIds((current) => toggleBookmarkIds(current, id));
  }

  return (
    <>
      <SearchBar />
      <section className="mt-6 md:mt-8" aria-labelledby="trending-heading">
        <h1
          id="trending-heading"
          className="text-[20px] leading-[1.25] font-light tracking-[-0.3px] text-foreground md:text-[32px] md:tracking-[-0.5px]"
        >
          Trending
        </h1>
        <ScrollArea orientation="horizontal" className="mt-4 w-full md:mt-6">
          <div className="flex w-max gap-4 pb-4 md:gap-10">
            {trending.map((show) => (
              <MainTileCard
                key={show.id}
                show={show}
                bookmarked={bookmarkedIds.has(show.id)}
                onBookmarkChange={() => handleBookmarkChange(show.id)}
              />
            ))}
          </div>
        </ScrollArea>
      </section>
      <section className="mt-6 md:mt-10" aria-labelledby="recommended-heading">
        <h2
          id="recommended-heading"
          className="text-[20px] leading-[1.25] font-light tracking-[-0.3px] text-foreground md:text-[32px] md:tracking-[-0.5px]"
        >
          Recommended for you
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:mt-6 md:grid-cols-3 md:gap-x-7 md:gap-y-6 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8">
          {recommended.map((show) => (
            <SubTileCard
              key={show.id}
              show={show}
              bookmarked={bookmarkedIds.has(show.id)}
              onBookmarkChange={() => handleBookmarkChange(show.id)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
