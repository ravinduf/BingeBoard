import type { Metadata } from "next";

import { getShows } from "@/lib/shows";

import { HomeCatalog } from "./home-catalog";

export const instant = false;

export const metadata: Metadata = {
  title: "Home | BingeBoard",
};

export default function HomePage() {
  return <HomeCatalog shows={getShows()} />;
}
