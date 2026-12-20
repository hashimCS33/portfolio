"use client";

import { useParams } from "next/navigation";
import type { Locale } from "./locale";
import { translator } from "./messages";

export function useLocale() {
  const { lang } = useParams<{ lang: Locale }>();
  return { lang, t: translator(lang) };
}
