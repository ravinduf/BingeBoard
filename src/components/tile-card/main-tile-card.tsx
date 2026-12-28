"use client";

import Image from "next/image";

import type { Show } from "@/lib/shows";
import { cn } from "@/lib/utils";

import { BookmarkButton } from "./bookmark-button";
import { PlayOverlay } from "./play-overlay";
import { ShowMeta } from "./show-meta";

export function MainTileCard({
  show,
  bookmarked,
  onBookmarkChange,
  className,
}: {
  show: Show;
  bookmarked: boolean;
  onBookmarkChange: (bookmarked: boolean) => void;
  className?: string;
}) {
  const artwork =
    show.thumbnail.trending?.large ?? show.thumbnail.regular.large;

  return (
    <article
      className={cn(
        "group relative h-[140px] w-[240px] shrink-0 overflow-hidden rounded-lg md:h-[230px] md:w-[470px]",
        className,
      )}
    >
      <Image
        src={artwork}
        alt=""
        fill
        sizes="(max-width: 768px) 240px, 470px"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0_/_0%),rgb(0_0_0_/_75%))]"
      />
      <PlayOverlay title={show.title} />
      <BookmarkButton
        title={show.title}
        pressed={bookmarked}
        onPressedChange={onBookmarkChange}
      />
      <div className="absolute right-4 bottom-4 left-4 z-10 md:right-6 md:bottom-6 md:left-6">
        <ShowMeta show={show} />
        <h3 className="mt-1 text-[15px] leading-[1.25] font-medium text-white md:text-2xl">
          {show.title}
        </h3>
      </div>
    </article>
  );
}
