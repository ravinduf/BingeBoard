import { describe, expect, it } from "vitest";

import {
  getInitialBookmarkIds,
  getMovies,
  getShows,
  getTvSeries,
  splitHomeShows,
  toggleBookmarkIds,
} from "./shows";

describe("getShows", () => {
  it("loads the catalog and rewrites thumbnail paths for public assets", () => {
    const shows = getShows();

    expect(shows).toHaveLength(29);
    expect(shows[0]?.title).toBe("Beyond Earth");
    expect(shows[0]?.id).toBe("Beyond Earth");
    expect(shows[0]?.thumbnail.regular.large).toBe(
      "/assets/thumbnails/beyond-earth/regular/large.jpg",
    );
    expect(shows[0]?.thumbnail.trending?.small).toBe(
      "/assets/thumbnails/beyond-earth/trending/small.jpg",
    );
  });
});

describe("getMovies", () => {
  it("returns only Movie titles in catalog order", () => {
    const movies = getMovies(getShows());

    expect(movies).toHaveLength(15);
    expect(movies.every((show) => show.category === "Movie")).toBe(true);
    expect(movies[0]?.title).toBe("Beyond Earth");
    expect(movies.some((show) => show.title === "The Great Lands")).toBe(true);
    expect(movies.some((show) => show.category === "TV Series")).toBe(false);
  });
});

describe("getTvSeries", () => {
  it("returns only TV Series titles in catalog order", () => {
    const series = getTvSeries(getShows());

    expect(series).toHaveLength(14);
    expect(series.every((show) => show.category === "TV Series")).toBe(true);
    expect(series[0]?.title).toBe("Undiscovered Cities");
    expect(series.some((show) => show.title === "The Diary")).toBe(true);
    expect(series.some((show) => show.category === "Movie")).toBe(false);
  });
});

describe("splitHomeShows", () => {
  it("puts trending titles in the rail and the rest in recommended", () => {
    const { trending, recommended } = splitHomeShows(getShows());

    expect(trending).toHaveLength(5);
    expect(trending.every((show) => show.isTrending)).toBe(true);
    expect(recommended).toHaveLength(24);
    expect(recommended.every((show) => !show.isTrending)).toBe(true);
  });
});

describe("bookmark state", () => {
  it("seeds bookmarks from the catalog", () => {
    const ids = getInitialBookmarkIds(getShows());

    expect(ids.has("Beyond Earth")).toBe(false);
    expect(ids.size).toBeGreaterThan(0);
  });

  it("toggles a title in and out of the bookmarked set", () => {
    const added = toggleBookmarkIds(new Set(["1998"]), "Beyond Earth");
    expect(added.has("Beyond Earth")).toBe(true);
    expect(added.has("1998")).toBe(true);

    const removed = toggleBookmarkIds(added, "Beyond Earth");
    expect(removed.has("Beyond Earth")).toBe(false);
    expect(removed.has("1998")).toBe(true);
  });
});
