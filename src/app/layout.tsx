import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

import "./globals.css";


const inter = Inter({subsets: ["latin"]})

export const metadata: Metadata = {
  title: "Task Corporator",
  description: "Built for Modern Teams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="bg-background" lang="en">
      <body
        className={cn(inter.className,"antialised min-h-screen")}
      >
        {children}
      </body>
    </html>
  );
}
