import type { ReactNode } from "react";
import Image from "next/image";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-full flex-1 flex-col items-center px-6 py-12 md:py-[4.5rem]">
      <div className="mb-14 flex items-center gap-4 md:mb-[4.5rem] lg:mb-[5.1875rem]">
        <Image
          src="/logo.svg"
          alt=""
          width={33}
          height={27}
          priority
          aria-hidden
        />
        <p className="text-[1.625rem] leading-none font-medium tracking-[-0.5px] text-[var(--colors-red-500)]">
          BingeBoard
        </p>
      </div>
      {children}
    </main>
  );
}
