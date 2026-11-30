import type { Metadata } from "next";
import "./globals.css";

// 首頁與預設 Meta
export const metadata: Metadata = {
  title: "店家示範平台",
  description: "使用同一套版型去呈現不同店家",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
