import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { Show } from "@/lib/shows";

import { MainTileCard } from "./main-tile-card";
import { SubTileCard } from "./sub-tile-card";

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

const trendingShow: Show = {
  id: "Beyond Earth",
  title: "Beyond Earth",
  thumbnail: {
    trending: {
      small: "/assets/thumbnails/beyond-earth/trending/small.jpg",
      large: "/assets/thumbnails/beyond-earth/trending/large.jpg",
    },
    regular: {
      small: "/assets/thumbnails/beyond-earth/regular/small.jpg",
      medium: "/assets/thumbnails/beyond-earth/regular/medium.jpg",
      large: "/assets/thumbnails/beyond-earth/regular/large.jpg",
    },
  },
  year: 2019,
  category: "Movie",
  rating: "PG",
  isBookmarked: false,
  isTrending: true,
};

const recommendedShow: Show = {
  ...trendingShow,
  id: "The Great Lands",
  title: "The Great Lands",
  isTrending: false,
  thumbnail: {
    regular: trendingShow.thumbnail.regular,
  },
};

describe("MainTileCard", () => {
  it("shows trending metadata and toggles the bookmark control", async () => {
    const user = userEvent.setup();
    const onBookmarkChange = vi.fn();

    render(
      <MainTileCard
        show={trendingShow}
        bookmarked={false}
        onBookmarkChange={onBookmarkChange}
      />,
    );

    expect(screen.getByRole("heading", { name: "Beyond Earth" })).toBeInTheDocument();
    expect(screen.getByText("2019")).toBeInTheDocument();
    expect(screen.getByText("Movie")).toBeInTheDocument();
    expect(screen.getByText("PG")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play Beyond Earth" })).toBeInTheDocument();

    const bookmark = screen.getByRole("button", { name: "Bookmark Beyond Earth" });
    expect(bookmark).toHaveAttribute("aria-pressed", "false");

    await user.click(bookmark);
    expect(onBookmarkChange).toHaveBeenCalledWith(true);
  });
});

describe("SubTileCard", () => {
  it("shows recommended metadata below the artwork", async () => {
    const user = userEvent.setup();
    const onBookmarkChange = vi.fn();

    render(
      <SubTileCard
        show={recommendedShow}
        bookmarked
        onBookmarkChange={onBookmarkChange}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "The Great Lands" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Remove The Great Lands from bookmarks" }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(
      screen.getByRole("button", { name: "Remove The Great Lands from bookmarks" }),
    );
    expect(onBookmarkChange).toHaveBeenCalledWith(false);
  });
});
