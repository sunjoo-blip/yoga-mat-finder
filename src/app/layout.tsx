import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Gaegu } from "next/font/google";
import "./globals.css";

/** 손글씨 폰트 (한글 포함 전체 글리프를 셀프호스팅 → 이미지 저장에도 그대로 나옴) */
const hand = Gaegu({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-hand", display: "swap" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  // og:image 절대경로용 (src/app/opengraph-image.png 자동 연결)
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yoga-mat-finder.vercel.app"),
  title: "초보 요기니 테스트 | 요가 스타일 · 요가매트 찾기",
  description: "나한테 맞는 요가 스타일부터 첫 요가매트까지, 질문 몇 개로 찾아보세요.",
  openGraph: {
    title: "초보 요기니 테스트 🧘",
    description: "나한테 맞는 요가 스타일 · 내 첫 요가매트 찾기",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2B3E2F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={hand.variable}>
      <body>
        {children}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
