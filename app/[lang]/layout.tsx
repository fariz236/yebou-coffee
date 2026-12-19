import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { origin } from "@/lib/site";
import "../globals.css";

export const viewport = { themeColor: "#ecdcc8", colorScheme: "light" };

const serif = localFont({
  src: "../fonts/newsreader.woff2",
  weight: "350",
  style: "italic",
  variable: "--serif",
  display: "swap",
});
const sans = localFont({
  src: "../fonts/dm-sans.woff2",
  weight: "300 650",
  variable: "--sans",
  display: "swap",
});
const arabic = localFont({
  src: "../fonts/noto-sans-arabic.woff2",
  weight: "400",
  variable: "--arabic",
  display: "swap",
});
const amiri = localFont({
  src: "../fonts/amiri-regular.woff2",
  weight: "400",
  variable: "--amiri",
  display: "swap",
  preload: false,
});

type Params = { params: Promise<{ lang: string }> };
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const ar = lang === "ar";
  const title = ar
    ? "يِبو | قهوة مختصة في الدوحة، قطر"
    : "Yebou | Specialty Coffee in Doha, Qatar";
  const description = ar
    ? "تصفّح قائمة يِبو للقهوة المقطّرة والإسبريسو والماتشا والحلويات وحبوب القهوة، وزرنا في المرخية بالدوحة."
    : "Explore Yebou’s V60 coffees, espresso bar, matcha, desserts and retail beans. Find the menu, prices and directions to Al Markhiya in Doha.";
  return {
    metadataBase: new URL(origin),
    title,
    description,
    robots:
      process.env.YEBOU_REVIEW === "1"
        ? { index: false, follow: false }
        : undefined,
    icons: { icon: "/icon.png" },
    alternates: {
      canonical: "/" + lang,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      title,
      description,
      url: "/" + lang,
      siteName: "Yebou",
      type: "website",
      locale: ar ? "ar_QA" : "en_QA",
      alternateLocale: ar ? "en_QA" : "ar_QA",
      images: [
        {
          url: "/photos/coffee-pair.jpg",
          width: 1280,
          height: 853,
          alt: ar
            ? "قهوة يِبو الساخنة والمثلجة"
            : "Hot and iced coffee at Yebou",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/photos/coffee-pair.jpg"],
    },
  };
}
export default async function Layout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!["ar", "en"].includes(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={[
        serif.variable,
        sans.variable,
        arabic.variable,
        lang === "ar" ? amiri.variable : "",
      ].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
