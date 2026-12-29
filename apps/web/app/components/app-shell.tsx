"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface AppShellProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export function AppShell({ header, footer, children }: AppShellProps) {
  const pathname = usePathname();
  const isStandalone =
    pathname === "/access" ||
    pathname.startsWith("/access/") ||
    pathname === "/compare" ||
    pathname.startsWith("/compare/");

  if (isStandalone) {
    return <div className="flex-1">{children}</div>;
  }

  return (
    <>
      {header}
      <div className="flex-1">{children}</div>
      {footer}
    </>
  );
}
