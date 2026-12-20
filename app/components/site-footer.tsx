import { translator } from "../i18n/messages";
import { type Locale } from "../i18n/locale";
import { ArrowUp } from "lucide-react";
import { ChannelLinks } from "./community";
import { GitHubIcon } from "../common";
import { email, github } from "../content/site";

/** Page footer. `top` is the id of the element the "Back to top" link scrolls to. */
export function SiteFooter({ top, lang }: { top: string; lang: Locale }) {
  const t = translator(lang);
  return (
    <footer className="page-width flex items-center justify-between">
      <span>© {new Date().getFullYear()} {t("Hashim")} · {t("Software Developer")} · {t("Najaf, Iraq")}</span>
      <nav aria-label={t("Footer")} className="flex flex-wrap items-center">
        <a href={"mailto:" + email}>{t("Email")}</a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><GitHubIcon size={16} />GitHub</a>
        <ChannelLinks lang={lang} compact />
        <a className="icon-button" href={"#" + top} aria-label={t("Back to top")}><ArrowUp size={16} /></a>
      </nav>
    </footer>
  );
}
