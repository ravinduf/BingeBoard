import type { Metadata } from "next";

import { getShows, getTvSeries } from "@/lib/shows";

import { TvSeriesCatalog } from "./tv-series-catalog";

export const instant = false;

export const metadata: Metadata = {
  title: "TV Series | BingeBoard",
};

export default function TvSeriesPage() {
  return <TvSeriesCatalog shows={getTvSeries(getShows())} />;
}
