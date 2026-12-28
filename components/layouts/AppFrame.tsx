"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Header from "./Header";
import Navbar from "./Navbar";

export default function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthRoute = pathname.startsWith("/auth/");

  if (isAuthRoute) return <div className="auth-shell">{children}</div>;

  return (
    <div className="container">
      <div className="screen">
        <Navbar />
        <div className="contents">
          <Header />
          <main className="pages">{children}</main>
        </div>
      </div>
    </div>
  );
}
