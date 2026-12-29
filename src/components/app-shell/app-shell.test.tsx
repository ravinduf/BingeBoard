import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppNav } from "./app-nav";
import { SearchBar } from "./search-bar";

const pathname = vi.fn(() => "/");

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

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => pathname(),
}));

describe("SearchBar", () => {
  it("exposes a visible accessible name for the search field", () => {
    render(<SearchBar />);

    expect(
      screen.getByRole("searchbox", { name: "Search for movies or TV series" }),
    ).toBeInTheDocument();
  });

  it("uses the Movies search label when provided", () => {
    render(<SearchBar label="Search for movies" />);

    expect(
      screen.getByRole("searchbox", { name: "Search for movies" }),
    ).toBeInTheDocument();
  });

  it("uses the TV Series search label when provided", () => {
    render(<SearchBar label="Search for TV series" />);

    expect(
      screen.getByRole("searchbox", { name: "Search for TV series" }),
    ).toBeInTheDocument();
  });

  it("uses the Bookmarked search label when provided", () => {
    render(<SearchBar label="Search for bookmarked shows" />);

    expect(
      screen.getByRole("searchbox", { name: "Search for bookmarked shows" }),
    ).toBeInTheDocument();
  });
});

describe("AppNav", () => {
  beforeEach(() => {
    pathname.mockReturnValue("/");
  });

  it("marks Home as the current page", () => {
    render(<AppNav />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Movies" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(screen.getByRole("link", { name: "TV Series" })).toHaveAttribute(
      "href",
      "/tv-series",
    );
    expect(screen.getByRole("link", { name: "Bookmarked" })).toHaveAttribute(
      "href",
      "/bookmarks",
    );
  });

  it("marks Movies as the current page", () => {
    pathname.mockReturnValue("/movies");
    render(<AppNav />);

    expect(screen.getByRole("link", { name: "Movies" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks TV Series as the current page", () => {
    pathname.mockReturnValue("/tv-series");
    render(<AppNav />);

    expect(screen.getByRole("link", { name: "TV Series" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks Bookmarked as the current page", () => {
    pathname.mockReturnValue("/bookmarks");
    render(<AppNav />);

    expect(screen.getByRole("link", { name: "Bookmarked" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});
