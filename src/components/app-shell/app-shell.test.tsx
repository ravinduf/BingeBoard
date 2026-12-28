import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { AppNav } from "./app-nav";
import { SearchBar } from "./search-bar";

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
  usePathname: () => "/",
}));

describe("SearchBar", () => {
  it("exposes a visible accessible name for the search field", () => {
    render(<SearchBar />);

    expect(
      screen.getByRole("searchbox", { name: "Search for movies or TV series" }),
    ).toBeInTheDocument();
  });
});

describe("AppNav", () => {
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
});
