import type { Metadata } from "next";
import "./globals.scss";
import AppFrame from "@/components/layouts/AppFrame";
import QueryProvider from "@/components/providers/QueryProvider";

export const metadata: Metadata = {
  title: "Next.js and Supabase Starter Kit",
  description: "The fastest way to build apps with Next.js and Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <AppFrame>{children}</AppFrame>
        </QueryProvider>
      </body>
    </html>
  );
}
