import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alan| AI深度实践者·GEO实施教练·作者",
  description:
    "20年世界500强产研销，7年内外销营销经历。推动 AI 与工程融合，23年开始探索AI在企业的应用落地，专注AI企业数字营销，包含数字人短视频，GEO生成式搜索落地等AI应用。",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg'
  },
  openGraph: {
    title: "Alan| AI深度实践者·GEO实施教练·作者",
    description:
      "20年世界500强产研销，7年内外销营销经历。推动 AI 与工程融合，23年开始探索AI在企业的应用落地，专注AI企业数字营销，包含数字人短视频，GEO生成式搜索落地等AI应用。",
    url: "http://localhost:3000/",
    siteName: "Alan个人主页",
    locale: "zh_CN",
    type: "website",
    images: [
      {
        url: "/avatar.png",
        width: 1200,
        height: 630,
        alt: "Alan个人主页",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan| AI深度实践者·GEO实施教练·作者",
    description:
      "20年世界500强产研销，7年内外销营销经历。推动 AI 与工程融合，23年开始探索AI在企业的应用落地，专注AI企业数字营销，包含数字人短视频，GEO生成式搜索落地等AI应用。",
    images: ["/avatar.png"],
  },
  alternates: {
    canonical: "http://localhost:3000/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <div className="pt-14">
          {children}
        </div>
      </body>
    </html>
  );
}
