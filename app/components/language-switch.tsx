"use client";

import { useParams } from "next/navigation";
import { locales, localPath, type Locale } from "../i18n/locale";

export function LanguageSwitch() {
  const { lang, slug } = useParams<{ lang: Locale; slug?: string }>();
  const path = slug ? "/projects/" + slug : "/";
  return (
    <nav className="language-switch" dir="ltr" aria-label={lang === "ar" ? "اللغة" : "Language"}>
      {locales.map(locale => (
        <a
          key={locale}
          href={localPath(locale, path)}
          lang={locale}
          hrefLang={locale}
          aria-label={locale === "ar" ? "AR – العربية" : "EN – English"}
          aria-current={locale === lang ? "page" : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            document.cookie = `portfolio-lang=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
            if (lang !== locale) {
              window.location.assign(localPath(locale, path) + location.search + location.hash);
            }
          }}
        >
          {locale.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
