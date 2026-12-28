"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Avatar } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  BOOKMARKS_PATH,
  HOME_PATH,
  MOVIES_PATH,
  TV_SERIES_PATH,
} from "@/lib/auth-redirect";
import { cn } from "@/lib/utils";

const destinations = [
  { href: HOME_PATH, label: "Home", icon: "/assets/icon-nav-home.svg" },
  { href: MOVIES_PATH, label: "Movies", icon: "/assets/icon-nav-movies.svg" },
  {
    href: TV_SERIES_PATH,
    label: "TV Series",
    icon: "/assets/icon-nav-tv-series.svg",
  },
  {
    href: BOOKMARKS_PATH,
    label: "Bookmarked",
    icon: "/assets/icon-nav-bookmark.svg",
  },
] as const;

function isCurrentPath(pathname: string, href: string) {
  if (href === HOME_PATH) {
    return pathname === HOME_PATH || pathname === "/home";
  }

  return pathname === href;
}

export function AppNav() {
  const pathname = usePathname();

  return (
    <header className="bg-card md:mx-6 md:mt-6 md:rounded-[10px] lg:fixed lg:top-8 lg:bottom-8 lg:left-8 lg:mx-0 lg:mt-0 lg:flex lg:w-24 lg:flex-col lg:rounded-[20px]">
      <nav
        aria-label="Primary"
        className="flex h-14 items-center justify-between px-4 md:h-[72px] md:px-6 lg:h-full lg:flex-col lg:px-0 lg:py-8"
      >
        <Link href={HOME_PATH} aria-label="BingeBoard home" className="shrink-0">
          <Image
            src="/assets/logo.svg"
            alt=""
            width={25}
            height={20}
            className="md:h-[25px] md:w-8"
            priority
            aria-hidden
          />
        </Link>
        <ul className="flex items-center gap-6 md:gap-8 lg:mt-16 lg:flex-col lg:gap-10">
          {destinations.map((destination) => {
            const current = isCurrentPath(pathname, destination.href);

            return (
              <li key={destination.href}>
                <Link
                  href={destination.href}
                  aria-label={destination.label}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-11 hover:bg-transparent",
                    current
                      ? "text-white [&_span]:bg-white"
                      : "text-[var(--colors-blue-500)] hover:[&_span]:bg-white [&_span]:bg-[var(--colors-blue-500)]",
                  )}
                >
                  <span
                    aria-hidden
                    className="block size-4 bg-current md:size-5"
                    style={{
                      maskImage: `url(${destination.icon})`,
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskImage: `url(${destination.icon})`,
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <Avatar className="size-6 after:border-white md:size-8 lg:mt-auto lg:size-10">
          <Image
            src="/assets/image-avatar.png"
            alt="Profile"
            width={40}
            height={40}
            className="size-full rounded-full object-cover"
          />
        </Avatar>
      </nav>
    </header>
  );
}
