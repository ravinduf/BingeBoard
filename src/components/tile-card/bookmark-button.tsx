"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BookmarkButton({
  title,
  pressed,
  onPressedChange,
  className,
}: {
  title: string;
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-pressed={pressed}
      aria-label={pressed ? `Remove ${title} from bookmarks` : `Bookmark ${title}`}
      className={cn(
        "absolute top-2 right-2 z-20 size-11 rounded-full bg-[rgb(16_20_30_/_50%)] p-0 hover:bg-white hover:[&_img]:brightness-0 md:top-4 md:right-4",
        className,
      )}
      onClick={() => onPressedChange(!pressed)}
    >
      <span className="flex size-8 items-center justify-center rounded-full">
        <Image
          src={
            pressed
              ? "/assets/icon-bookmark-full.svg"
              : "/assets/icon-bookmark-empty.svg"
          }
          alt=""
          width={12}
          height={14}
          aria-hidden
        />
      </span>
    </Button>
  );
}
