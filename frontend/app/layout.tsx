import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Inter, Nanum_Myeongjo } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

/* Main Sans-Serif — UI, 인풋, 데이터 수치. Pretendard 는 CSS 폴백 스택에서 받는다. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/* Concept Serif — 보고서, 점수 인쇄, 라벨지 */
const fragmentMono = Fragment_Mono({
  variable: "--font-fragment",
  weight: "400",
  subsets: ["latin"],
});

/* 편지 — 3번 페이지 편지지. 한글 글리프가 커서 preload 하지 않는다 */
const nanumMyeongjo = Nanum_Myeongjo({
  variable: "--font-nanum",
  weight: ["400", "700"],
  preload: false,
});

/* 자막 — 조선굴림체(조선일보, 무료 배포 폰트). 원본(woff, 2.1MB)은 공유 카드 이미지(share/render.ts)가 그대로 쓰고,
   웹은 한글·기호(woff2, 323KB)와 한자(woff2, 1.1MB) 두 파일로 나눠 받는다. 브라우저는 화면에 나온 글자가 든 파일만 받는다(unicode-range) */
const chosunGulim = localFont({
  src: "./fonts/ChosunGu-common.woff2",
  variable: "--font-chosun",
  preload: false,
  adjustFontFallback: false, // 대체 글꼴을 끼우면 한자가 한자 파일까지 못 간다
  declarations: [{ prop: "unicode-range", value: "U+20-7F,U+A1,U+A4,U+A7-A8,U+AA,U+AD,U+B0-B4,U+B6-BA,U+BC-BF,U+C6,U+D0,U+D7-D8,U+DE-DF,U+E6,U+F0,U+F7-F8,U+FE,U+111,U+126-127,U+131-133,U+138,U+13F-142,U+149-14B,U+152-153,U+166-167,U+2C7,U+2D0,U+2D8-2DB,U+2DD,U+391-3A1,U+3A3-3A9,U+3B1-3C1,U+3C3-3C9,U+401,U+410-44F,U+451,U+2015,U+2018-2019,U+201C-201D,U+2020-2021,U+2025-2026,U+2030,U+2032-2033,U+203B,U+2074,U+207F,U+2081-2084,U+20A9,U+20AC,U+2103,U+2109,U+2113,U+2116,U+2121-2122,U+2126,U+212B,U+2153-2154,U+215B-215E,U+2160-2169,U+2170-2179,U+2190-2199,U+21D2,U+21D4,U+2200,U+2202-2203,U+2207-2208,U+220B,U+220F,U+2211,U+221A,U+221D-221E,U+2220,U+2225,U+2227-222C,U+222E,U+2234-2235,U+223C-223D,U+2252,U+2260-2261,U+2264-2265,U+226A-226B,U+2282-2283,U+2286-2287,U+2299,U+22A5,U+2312,U+2460-246E,U+2474-2482,U+249C-24B5,U+24D0-24E9,U+2500-2503,U+250C-254B,U+2592,U+25A0-25A1,U+25A3-25A9,U+25B2-25B3,U+25B6-25B7,U+25BC-25BD,U+25C0-25C1,U+25C6-25C8,U+25CB,U+25CE-25D1,U+2605-2606,U+260E-260F,U+261C,U+261E,U+2640,U+2642,U+2660-2661,U+2663-2665,U+2667-266A,U+266C-266D,U+3000-3003,U+3008-3011,U+3013-3015,U+3041-3093,U+30A1-30F6,U+3131-318E,U+3200-321C,U+3260-327B,U+327F,U+3380-3384,U+3388-33CA,U+33CF-33D0,U+33D3,U+33D6,U+33D8,U+33DB-33DD,U+AC00-D7A3,U+FF01-FF5E,U+FFE0-FFE3,U+FFE5-FFE6" }],
});
const chosunHanja = localFont({
  src: "./fonts/ChosunGu-rest.woff2",
  variable: "--font-chosun-hanja",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+3400-4DBF,U+4E00-9FFF,U+F900-FAFF" }],
});

export const metadata: Metadata = {
  title: "cabinet",
  description: "상황과 감정을 적으면 서류함에서 음악을 건져 올려 주는 아카이브",
};

/* 폰 — 노치·홈 막대 자리까지 화면을 쓰고(자막은 CSS env() 로 안전 영역을 피한다), 키보드가 올라오면 화면이 그만큼 줄어든다(안드로이드 크롬.
   아이폰은 이 값을 모른다 — 입력칸을 화면 위쪽에 둬서 키보드에 안 가리게 한다) */
export const viewport: Viewport = {
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${inter.variable} ${fragmentMono.variable} ${nanumMyeongjo.variable} ${chosunGulim.variable} ${chosunHanja.variable} h-full antialiased`}>
      <body>
        {/* 영화 비율 프레임 — 모든 화면이 이 안에서 돌아간다 (globals.css .cinema) */}
        <div className="cinema">{children}</div>
        {/* 자막 띠 — 프레임 아래 검은 영역. 자막은 여기로 옮겨 그린다 */}
        <div id="cinema-sub" className="cinema-sub" />
        {/* Vercel Web Analytics(방문·이탈) — Vercel 대시보드에서 Analytics 를 켜야 이 주소가 산다. 배포에서만 */}
        {process.env.VERCEL && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
