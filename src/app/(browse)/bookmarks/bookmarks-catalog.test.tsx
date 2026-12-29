import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { BookmarkProvider } from "@/components/app-shell/bookmark-provider";
import { getInitialBookmarkIds, getShows } from "@/lib/shows";

import { BookmarksCatalog } from "./bookmarks-catalog";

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

describe("BookmarksCatalog", () => {
  it("renders seeded bookmarked movies and TV series", () => {
    const shows = getShows();

    render(
      <BookmarkProvider initialBookmarkedIds={[...getInitialBookmarkIds(shows)]}>
        <BookmarksCatalog shows={shows} />
      </BookmarkProvider>,
    );

    expect(
      screen.getByRole("searchbox", { name: "Search for bookmarked shows" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Bookmarked Movies" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Bookmarked TV Series" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Relentless" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Dark Side of the Moon" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Beyond Earth" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "1998" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Remove Relentless from bookmarks",
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("hides a title after it is unbookmarked", async () => {
    const user = userEvent.setup();
    const shows = getShows();

    render(
      <BookmarkProvider initialBookmarkedIds={["Relentless", "Dogs"]}>
        <BookmarksCatalog shows={shows} />
      </BookmarkProvider>,
    );

    await user.click(
      screen.getByRole("button", { name: "Remove Relentless from bookmarks" }),
    );

    expect(
      screen.queryByRole("heading", { name: "Relentless" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Bookmarked Movies" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Dogs" })).toBeInTheDocument();
  });

  it("shows an empty state when nothing is bookmarked", () => {
    render(
      <BookmarkProvider initialBookmarkedIds={[]}>
        <BookmarksCatalog shows={getShows()} />
      </BookmarkProvider>,
    );

    expect(
      screen.getByRole("searchbox", { name: "Search for bookmarked shows" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "No bookmarked shows. Bookmark a movie or TV series to see it here.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Bookmarked Movies" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Bookmarked TV Series" }),
    ).not.toBeInTheDocument();
  });
});
