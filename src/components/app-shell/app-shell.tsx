import type { ReactNode } from "react";

import { AppNav } from "./app-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col lg:flex-row">
      <AppNav />
      <div className="flex min-w-0 flex-1 flex-col px-4 pt-6 pb-8 md:px-6 md:pt-8 lg:pt-16 lg:pr-9 lg:pb-14 lg:pl-[164px]">
        {children}
      </div>
    </div>
  );
}
