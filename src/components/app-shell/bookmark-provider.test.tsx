import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { BookmarkProvider, useBookmarks } from "./bookmark-provider";

function BookmarkProbe({ id }: { id: string }) {
  const { bookmarkedIds, toggleBookmark } = useBookmarks();

  return (
    <button type="button" onClick={() => toggleBookmark(id)}>
      {bookmarkedIds.has(id) ? `${id} saved` : `${id} unsaved`}
    </button>
  );
}

describe("BookmarkProvider", () => {
  it("shares toggles across consumers", async () => {
    const user = userEvent.setup();

    render(
      <BookmarkProvider initialBookmarkedIds={[]}>
        <BookmarkProbe id="Beyond Earth" />
        <BookmarkProbe id="Beyond Earth" />
      </BookmarkProvider>,
    );

    expect(screen.getAllByRole("button", { name: "Beyond Earth unsaved" })).toHaveLength(
      2,
    );

    await user.click(screen.getAllByRole("button", { name: "Beyond Earth unsaved" })[0]!);

    expect(screen.getAllByRole("button", { name: "Beyond Earth saved" })).toHaveLength(2);
  });

  it("hydrates bookmarks from the initial ids", () => {
    render(
      <BookmarkProvider initialBookmarkedIds={["Beyond Earth"]}>
        <BookmarkProbe id="Beyond Earth" />
      </BookmarkProvider>,
    );

    expect(
      screen.getByRole("button", { name: "Beyond Earth saved" }),
    ).toBeInTheDocument();
  });
});
