import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "龙羊酒业｜天槠酒｜天赐槠果，江南野酿",
  description:
    "龙羊酒业承袭杭州本地五代酿酒传承，主打天槠酒，以江南山野苦槠果为灵魂原料，打造具有地方文化气质的江南野酿品牌。",
  keywords: [
    "龙羊酒业",
    "天槠酒",
    "苦槠酒",
    "江南野酿",
    "杭州本地酒",
    "富阳本地酒",
    "地方文化酒",
    "杨梅酒",
    "青梅酒",
    "苦槠文明",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
