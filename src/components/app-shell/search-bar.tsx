"use client";

import Image from "next/image";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SearchBar({
  label = "Search for movies or TV series",
}: {
  label?: string;
}) {
  return (
    <form
      role="search"
      className="flex items-center gap-4 md:gap-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <Image
        src="/assets/icon-search.svg"
        alt=""
        width={24}
        height={24}
        className="size-6 shrink-0 md:size-8"
        aria-hidden
      />
      <Label htmlFor="show-search" className="sr-only">
        {label}
      </Label>
      <Input
        id="show-search"
        name="q"
        type="search"
        placeholder={label}
        autoComplete="off"
        className="h-10 rounded-none border-0 bg-transparent px-0 text-base font-light text-foreground shadow-none placeholder:text-muted-foreground focus-visible:border-b focus-visible:border-foreground focus-visible:ring-0 md:h-12 md:text-2xl dark:bg-transparent"
      />
    </form>
  );
}
