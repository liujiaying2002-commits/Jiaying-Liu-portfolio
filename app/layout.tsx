import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Warmice · Jiaying (Lucy) Liu — 数字人文与多媒体叙事",
  description:
    "Voicing the Margins, Reimagining the Medium. 数字人文研究者、多媒体叙事创作者、AI 伦理探索者。",
  keywords: [
    "数字人文",
    "多媒体叙事",
    "Warmice",
    "Jiaying Liu",
    "作品集",
    "Portfolio",
  ],
  authors: [{ name: "Jiaying (Lucy) Liu" }],
  openGraph: {
    title: "Warmice · Jiaying (Lucy) Liu",
    description: "Voicing the Margins, Reimagining the Medium",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${playfair.variable} ${dmSans.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
