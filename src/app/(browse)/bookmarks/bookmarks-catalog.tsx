"use client";

import { useBookmarks } from "@/components/app-shell/bookmark-provider";
import { SearchBar } from "@/components/app-shell/search-bar";
import { SubTileCard } from "@/components/tile-card/sub-tile-card";
import { getMovies, getTvSeries, type Show } from "@/lib/shows";

const headingClassName =
  "text-[20px] leading-[1.25] font-light tracking-[-0.3px] text-foreground md:text-[32px] md:tracking-[-0.5px]";

const gridClassName =
  "mt-4 grid grid-cols-2 gap-x-4 gap-y-4 md:mt-6 md:grid-cols-3 md:gap-x-7 md:gap-y-6 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8";

function BookmarkSection({
  headingId,
  heading,
  headingLevel,
  shows,
  bookmarkedIds,
  toggleBookmark,
  className,
}: {
  headingId: string;
  heading: string;
  headingLevel: "h1" | "h2";
  shows: Show[];
  bookmarkedIds: Set<string>;
  toggleBookmark: (id: string) => void;
  className?: string;
}) {
  const Heading = headingLevel;

  return (
    <section className={className} aria-labelledby={headingId}>
      <Heading id={headingId} className={headingClassName}>
        {heading}
      </Heading>
      <div className={gridClassName}>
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
  );
}

export function BookmarksCatalog({ shows }: { shows: Show[] }) {
  const { bookmarkedIds, toggleBookmark } = useBookmarks();
  const bookmarkedShows = shows.filter((show) => bookmarkedIds.has(show.id));
  const movies = getMovies(bookmarkedShows);
  const series = getTvSeries(bookmarkedShows);
  const hasMovies = movies.length > 0;
  const hasSeries = series.length > 0;

  return (
    <>
      <SearchBar label="Search for bookmarked shows" />
      {!hasMovies && !hasSeries ? (
        <p className="mt-6 text-[15px] font-light text-muted-foreground md:mt-8">
          No bookmarked shows. Bookmark a movie or TV series to see it here.
        </p>
      ) : null}
      {hasMovies ? (
        <BookmarkSection
          headingId="bookmarked-movies-heading"
          heading="Bookmarked Movies"
          headingLevel="h1"
          shows={movies}
          bookmarkedIds={bookmarkedIds}
          toggleBookmark={toggleBookmark}
          className="mt-6 md:mt-8"
        />
      ) : null}
      {hasSeries ? (
        <BookmarkSection
          headingId="bookmarked-tv-series-heading"
          heading="Bookmarked TV Series"
          headingLevel={hasMovies ? "h2" : "h1"}
          shows={series}
          bookmarkedIds={bookmarkedIds}
          toggleBookmark={toggleBookmark}
          className={hasMovies ? "mt-6 md:mt-10" : "mt-6 md:mt-8"}
        />
      ) : null}
    </>
  );
}
