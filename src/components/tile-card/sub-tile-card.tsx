"use client";

import Image from "next/image";

import type { Show } from "@/lib/shows";
import { cn } from "@/lib/utils";

import { BookmarkButton } from "./bookmark-button";
import { PlayOverlay } from "./play-overlay";
import { ShowMeta } from "./show-meta";

export function SubTileCard({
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
  return (
    <article className={cn("group min-w-0", className)}>
      <div className="relative aspect-[164/110] overflow-hidden rounded-lg md:aspect-[220/140] lg:aspect-[280/174]">
        <Image
          src={show.thumbnail.regular.large}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
        <PlayOverlay title={show.title} />
        <BookmarkButton
          title={show.title}
          pressed={bookmarked}
          onPressedChange={onBookmarkChange}
        />
      </div>
      <div className="mt-2">
        <ShowMeta show={show} className="text-white/75" />
        <h3 className="mt-1 text-[14px] leading-[1.25] font-medium text-white md:text-[18px]">
          {show.title}
        </h3>
      </div>
    </article>
  );
}
