import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/libre-franklin";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alwin Srisundar — Advocate | Criminal Defence & Corporate Counsel, Mumbai",
  description:
    "Chambers of Alwin Srisundar, Advocate. Criminal defence and corporate & commercial counsel appearing before courts and tribunals in Mumbai, Maharashtra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brass-500 focus:text-ink-950 focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
