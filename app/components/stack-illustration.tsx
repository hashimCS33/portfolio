import { translator } from "../i18n/messages";
import { type Locale } from "../i18n/locale";
import Image from "next/image";

/** The callouts and the image share a coordinate system at every viewport size. */
export function StackIllustration({ lang }: { lang: Locale }) {
  const t = translator(lang);
  return (
    <figure className="stack-figure" aria-label={t("Three layers of a backend system")}>
      <Image
        src="/art/system-stack.webp"
        alt={t("An exploded stack of three machined plates representing the API, business logic and database.")}
        width={1080}
        height={1080}
        unoptimized
        fetchPriority="high"
        loading="eager"
      />
      <svg aria-hidden="true" viewBox="0 0 680 560" fill="none">
        <path className="registration" d="M48 76h12m-6-6v12 M636 51h12m-6-6v12 M42 478h12m-6-6v12 M630 511h12m-6-6v12" />
        <path className="leader" d="M509 178l65-65h98M161 298l-53-53H0M509 411l55 55h108" />
        {[[509,178],[161,298],[509,411]].map(([cx, cy]) => (
          <g key={cy} transform={`translate(${cx} ${cy})`}>
            <circle r="6.5" fill="var(--paper)" />
            <circle r="4" fill="var(--signal)" />
          </g>
        ))}
      </svg>
      <span className="layer-api">{t("API layer")}</span>
      <span className="layer-logic">{t("Business logic")}</span>
      <span className="layer-data">{t("Database")}</span>
    </figure>
  );
}
