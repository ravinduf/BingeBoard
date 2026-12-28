import type { Metadata } from "next";

import { getMovies, getShows } from "@/lib/shows";

import { MoviesCatalog } from "./movies-catalog";

export const instant = false;

export const metadata: Metadata = {
  title: "Movies | BingeBoard",
};

export default function MoviesPage() {
  return <MoviesCatalog shows={getMovies(getShows())} />;
}
