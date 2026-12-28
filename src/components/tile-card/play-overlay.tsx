"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PlayOverlay({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 group-hover:pointer-events-auto group-focus-within:pointer-events-auto [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100 [@media(hover:none)]:bg-black/25",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        className="pointer-events-auto h-12 gap-4 rounded-[28.5px] bg-white/25 pr-6 pl-2 text-[18px] font-medium text-white hover:bg-white/25 hover:text-white"
        aria-label={`Play ${title}`}
      >
        <Image
          src="/assets/icon-play.svg"
          alt=""
          width={30}
          height={30}
          aria-hidden
        />
        Play
      </Button>
    </div>
  );
}
