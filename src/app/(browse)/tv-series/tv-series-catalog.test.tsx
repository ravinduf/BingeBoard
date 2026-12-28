import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { BookmarkProvider } from "@/components/app-shell/bookmark-provider";
import { getShows, getTvSeries } from "@/lib/shows";

import { TvSeriesCatalog } from "./tv-series-catalog";

vi.mock("next/image", () => ({
  default: ({
    alt,
    src,
  }: {
    alt: string;
    src: string;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} src={src} />
  ),
}));

describe("TvSeriesCatalog", () => {
  it("renders TV titles and the TV Series search label", () => {
    const series = getTvSeries(getShows());

    render(
      <BookmarkProvider initialBookmarkedIds={["Dark Side of the Moon"]}>
        <TvSeriesCatalog shows={series} />
      </BookmarkProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "TV Series" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("searchbox", { name: "Search for TV series" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Diary" })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "The Great Lands" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Remove Dark Side of the Moon from bookmarks",
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("toggles a TV bookmark through the shared provider", async () => {
    const user = userEvent.setup();
    const series = getTvSeries(getShows()).filter(
      (show) => show.title === "The Diary",
    );

    render(
      <BookmarkProvider initialBookmarkedIds={[]}>
        <TvSeriesCatalog shows={series} />
      </BookmarkProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Bookmark The Diary" }));

    expect(
      screen.getByRole("button", { name: "Remove The Diary from bookmarks" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
