export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export function localPath(lang: Locale, path = "/") {
  return lang === "en" ? path : "/ar" + (path === "/" ? "" : path);
}

export function alternates(lang: Locale, path = "/") {
  return {
    canonical: localPath(lang, path),
    languages: { en: path, ar: localPath("ar", path), "x-default": path },
  };
}
