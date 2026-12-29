"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import Header from "./Header";
import Navbar from "./Navbar";

export default function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthRoute = pathname.startsWith("/auth/");
  const containerStyle: CSSProperties & {
    "--container-background-image": string;
  } = {
    "--container-background-image": `url("${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/main-bg.png")`,
  };

  if (isAuthRoute) return <div className="auth-shell">{children}</div>;

  return (
    <div className="container" style={containerStyle}>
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
