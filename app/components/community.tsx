import { translator } from "../i18n/messages";
import { type Locale } from "../i18n/locale";
import { ArrowUpRight } from "lucide-react";

const channels = [
  { name: "YouTube", handle: "@CodeHash12", url: "https://www.youtube.com/@CodeHash12" },
  { name: "TikTok", handle: "@computer_cs", url: "https://www.tiktok.com/@computer_cs" },
];

function ChannelIcon({ name }: { name: string }) {
  if (name === "YouTube") {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <path fill="#ff0033" d="M20 6C15 6 7 6.1 4.6 6.9A5 5 0 0 0 1 10.5C.2 13 0 17 0 20s.2 7 1 9.5a5 5 0 0 0 3.6 3.6C7 33.9 15 34 20 34s13-.1 15.4-.9a5 5 0 0 0 3.6-3.6C39.8 27 40 23 40 20s-.2-7-1-9.5a5 5 0 0 0-3.6-3.6C33 6.1 25 6 20 6Z" />
        <path fill="white" d="M16 14v12l10-6z" />
      </svg>
    );
  }

  const note = "M21 3h6a9 9 0 0 0 9 9v6a15 15 0 0 1-9-3v11a11 11 0 1 1-13-10.8v6.2A5 5 0 1 0 21 26Z";
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#25f4ee" d={note} transform="translate(-1.6 -1.4)" />
      <path fill="#fe2c55" d={note} transform="translate(1.6 1.4)" />
      <path fill="#111" d={note} />
    </svg>
  );
}

export function ChannelLinks({ compact = false, lang }: { compact?: boolean; lang: Locale }) {
  const t = translator(lang);
  return channels.map(({ name, handle, url }) => (
    <a
      key={name}
      href={url}
      className={compact ? "channel-link" : "channel-card"}
      target="_blank"
      rel="noopener noreferrer"
    >
      {!compact && <ChannelIcon name={name} />}
      <span>{name}{!compact && <span dir="ltr" className="channel-handle">{handle}</span>}</span>
      <ArrowUpRight size={compact ? 14 : 20} aria-hidden="true" />
      <span className="sr-only"> {t("(opens in a new tab)")}</span>
    </a>
  ));
}

export function Community({ lang }: { lang: Locale }) {
  const t = translator(lang);
  return (
    <section className="page-width community" id="community" aria-labelledby="community-title">
      <div>
        <p className="mono">{t("Content & Community")}</p>
        <h2 id="community-title">{t("Building Software.")} <br />{t("Sharing Knowledge")}<span>.</span></h2>
        <p className="community-description">
          {t("I create educational content about software engineering, system design, programming, and AI-powered development workflows.")}
        </p>
      </div>
      <div className="channels"><ChannelLinks lang={lang} /></div>
    </section>
  );
}
