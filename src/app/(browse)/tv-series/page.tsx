import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "TV Series | BingeBoard",
};

export default function TvSeriesPage() {
  return (
    <section>
      <h1 className="text-[20px] leading-[1.25] font-light tracking-[-0.3px] md:text-[32px] md:tracking-[-0.5px]">
        TV Series
      </h1>
      <p className="mt-4 text-[15px] font-light text-muted-foreground">
        TV series titles will appear here.
      </p>
    </section>
  );
}
