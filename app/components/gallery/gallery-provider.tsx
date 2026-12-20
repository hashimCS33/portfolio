"use client";

import { useLocale } from "../../i18n/use-locale";

import { createContext, use, useState, type ReactNode } from "react";
import type { Screenshot } from "../../content/types";
import { Lightbox } from "./lightbox";

/** A screenshot in the viewer's sequence, with the name of the group it belongs to. */
export type GalleryItem = { shot: Screenshot; group: string };

const OpenScreenshot = createContext<(index: number) => void>(() => {});

/**
 * Shares one fullscreen viewer between every screenshot on a page, so the cover image and the
 * gallery below it can sit in different sections and still browse as one sequence.
 */
export function GalleryProvider({ items, label, children }: {
  items: GalleryItem[];
  /** Accessible name of the viewer, such as "TradeCore screenshots". */
  label: string;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <OpenScreenshot value={setIndex}>
      {children}
      {index !== null && (
        <Lightbox
          items={items}
          index={index}
          label={label}
          onChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </OpenScreenshot>
  );
}

/** A button that opens the viewer at the given screenshot. */
export function ScreenshotButton({ index, caption, className, children }: {
  index: number;
  caption: string;
  className?: string;
  children: ReactNode;
}) {
  const { t } = useLocale();
  const open = use(OpenScreenshot);
  return (
    <button
      type="button"
      className={className ? "shot-button " + className : "shot-button"}
      onClick={() => open(index)}
      aria-haspopup="dialog"
      aria-label={t("Open gallery") + ". " + caption}
    >
      {children}
    </button>
  );
}
