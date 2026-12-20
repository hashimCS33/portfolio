"use client";

import { useLocale } from "../../i18n/use-locale";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import Image from "next/image";
import type { Platform } from "../../content/types";
import { ScreenshotFrame } from "../screenshot-frame";
import { ScreenshotButton, type GalleryItem } from "./gallery-provider";

export function ScreenshotGroups({ items, platform }: { items: GalleryItem[]; platform: Platform }) {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const current = items[index];
  const groups = [...new Set(items.map(item => item.group))];
  const count = items.length;
  const mobile = platform === "mobile";

  return (
    <div className={"tour " + platform}>
      <div ref={preview} className="tour-preview">
        <ScreenshotButton index={index} caption={current.shot.caption} className="tour-screen">
          <ScreenshotFrame
            key={current.shot.src}
            shot={current.shot}
            platform={platform}
            sizes={mobile ? "(max-width: 767px) 55vw, 270px" : "(max-width: 767px) 90vw, (max-width: 1440px) 50vw, 740px"}
          />
          <span className="expand-hint"><Expand size={16} /></span>
        </ScreenshotButton>
        <div className="tour-controls">
          <div aria-live="polite" aria-atomic="true">
            <p className="mono"><bdi dir="ltr">{String(index + 1).padStart(2, "0")} / {count}</bdi> · {current.group}</p>
            <p>{current.shot.caption}</p>
          </div>
          <div className="flex gap-2">
            <button className="icon-button" onClick={() => setIndex((index + count - 1) % count)} aria-label={t("Previous tour screen")}><ArrowLeft size={18} /></button>
            <button className="icon-button" onClick={() => setIndex((index + 1) % count)} aria-label={t("Next tour screen")}><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <div className="tour-groups">
        {groups.map(group => (
          <div key={group} role="group" aria-label={group}>
            <h3>{group}</h3>
            <div className="tour-thumbs">
              {items.map(({ shot, group: name }, position) => name === group && (
                <button
                  key={shot.src}
                  type="button"
                  aria-label={`${t("Show screen")} ${position + 1}. ${shot.caption}`}
                  aria-pressed={position === index}
                  onClick={() => {
                    setIndex(position);
                    // A tall phone capture can be above the viewport when selecting a thumbnail.
                    preview.current?.scrollIntoView({ block: "nearest" });
                  }}
                >
                  <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes="110px" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
