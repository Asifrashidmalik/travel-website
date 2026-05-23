import "./globals.css";
import type { Metadata } from "next";
import TransitionProvider from "@/components/TransitionProvider";

export const metadata: Metadata = {
  title: "Travel Website",
  description: "Modern animated travel website built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="
          overflow-x-hidden
          bg-black
          text-white
          antialiased
        "
      >
        <TransitionProvider>
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}