import showsJson from "@/data/shows.json";

export type ShowCategory = "Movie" | "TV Series";

export type ShowThumbnail = {
  trending?: {
    small: string;
    large: string;
  };
  regular: {
    small: string;
    medium: string;
    large: string;
  };
};

export type Show = {
  id: string;
  title: string;
  thumbnail: ShowThumbnail;
  year: number;
  category: ShowCategory;
  rating: string;
  isBookmarked: boolean;
  isTrending: boolean;
};

type RawShow = Omit<Show, "id" | "thumbnail"> & {
  thumbnail: {
    trending?: {
      small: string;
      large: string;
    };
    regular: {
      small: string;
      medium: string;
      large: string;
    };
  };
};

function toPublicAssetPath(path: string) {
  return path.replace(/^\.\/assets/, "/assets");
}

function normalizeShow(show: RawShow): Show {
  return {
    ...show,
    id: show.title,
    thumbnail: {
      trending: show.thumbnail.trending
        ? {
            small: toPublicAssetPath(show.thumbnail.trending.small),
            large: toPublicAssetPath(show.thumbnail.trending.large),
          }
        : undefined,
      regular: {
        small: toPublicAssetPath(show.thumbnail.regular.small),
        medium: toPublicAssetPath(show.thumbnail.regular.medium),
        large: toPublicAssetPath(show.thumbnail.regular.large),
      },
    },
  };
}

export function getShows(): Show[] {
  return (showsJson as RawShow[]).map(normalizeShow);
}

export function splitHomeShows(shows: Show[]) {
  return {
    trending: shows.filter((show) => show.isTrending),
    recommended: shows.filter((show) => !show.isTrending),
  };
}

export function getMovies(shows: Show[]) {
  return shows.filter((show) => show.category === "Movie");
}

export function getTvSeries(shows: Show[]) {
  return shows.filter((show) => show.category === "TV Series");
}

export function toggleBookmarkIds(bookmarkedIds: Iterable<string>, id: string) {
  const next = new Set(bookmarkedIds);

  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }

  return next;
}

export function getInitialBookmarkIds(shows: Show[]) {
  return new Set(shows.filter((show) => show.isBookmarked).map((show) => show.id));
}
