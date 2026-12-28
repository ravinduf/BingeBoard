import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "Movies | BingeBoard",
};

export default function MoviesPage() {
  return (
    <section>
      <h1 className="text-[20px] leading-[1.25] font-light tracking-[-0.3px] md:text-[32px] md:tracking-[-0.5px]">
        Movies
      </h1>
      <p className="mt-4 text-[15px] font-light text-muted-foreground">
        Movie titles will appear here.
      </p>
    </section>
  );
}
