import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "../globals.css";
import { locales, type Locale } from "../i18n/locale";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map(lang => ({ lang }));
}

type Props = LayoutProps<"/[lang]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ar = (await params).lang === "ar";
  return {
    metadataBase: new URL(domain ? "https://" + domain : "http://localhost:" + (process.env.PORT || "3000")),
    title: {
      default: ar ? "هاشم — مطوّر برمجيات | تطوير الأنظمة الخلفية باستخدام ‎.NET" : "Hashim — Software Developer | .NET Backend Development",
      template: ar ? "%s — هاشم، مطوّر برمجيات" : "%s — Hashim, Software Developer",
    },
    description: ar
      ? "هاشم مطوّر برمجيات من النجف في العراق، متخصّص في بناء الأنظمة الخلفية باستخدام ‎.NET. استكشف مشاريعه في سلامة المعاملات وأمن واجهات البرمجة وتكامل البيانات."
      : "Hashim is a Software Developer in Najaf, Iraq, specializing in .NET backends. Explore his projects in transaction safety, API security, and data integrity.",
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
