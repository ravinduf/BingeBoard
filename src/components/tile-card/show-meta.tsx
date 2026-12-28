import Image from "next/image";

import type { Show } from "@/lib/shows";
import { cn } from "@/lib/utils";

const categoryIcons = {
  Movie: "/assets/icon-category-movie.svg",
  "TV Series": "/assets/icon-category-tv.svg",
} as const;

export function ShowMeta({
  show,
  className,
}: {
  show: Pick<Show, "year" | "category" | "rating">;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-2 text-[11px] leading-[1.25] font-light text-white/75 md:text-[13px]",
        className,
      )}
    >
      <span>{show.year}</span>
      <span aria-hidden className="size-[3px] rounded-full bg-white/50" />
      <span className="inline-flex items-center gap-1.5">
        <Image
          src={categoryIcons[show.category]}
          alt=""
          width={12}
          height={12}
          aria-hidden
        />
        {show.category}
      </span>
      <span aria-hidden className="size-[3px] rounded-full bg-white/50" />
      <span>{show.rating}</span>
    </p>
  );
}
