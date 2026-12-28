import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { BookmarkProvider } from "@/components/app-shell/bookmark-provider";
import { getMovies, getShows } from "@/lib/shows";

import { MoviesCatalog } from "./movies-catalog";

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

describe("MoviesCatalog", () => {
  it("renders movie titles and the Movies search label", () => {
    const movies = getMovies(getShows());

    render(
      <BookmarkProvider initialBookmarkedIds={["The Great Lands"]}>
        <MoviesCatalog shows={movies} />
      </BookmarkProvider>,
    );

    expect(screen.getByRole("heading", { name: "Movies" })).toBeInTheDocument();
    expect(
      screen.getByRole("searchbox", { name: "Search for movies" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The Great Lands" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Undiscovered Cities" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Remove The Great Lands from bookmarks",
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("toggles a movie bookmark through the shared provider", async () => {
    const user = userEvent.setup();
    const movies = getMovies(getShows()).slice(0, 1);

    render(
      <BookmarkProvider initialBookmarkedIds={[]}>
        <MoviesCatalog shows={movies} />
      </BookmarkProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Bookmark Beyond Earth" }));

    expect(
      screen.getByRole("button", { name: "Remove Beyond Earth from bookmarks" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
