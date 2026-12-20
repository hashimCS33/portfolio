"use client";

import { useLocale } from "../../i18n/use-locale";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryItem } from "./gallery-provider";

const swipeDistance = 50;

export function Lightbox({ items, index, label, onChange, onClose }: {
  items: GalleryItem[];
  index: number;
  label: string;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLocale();
  const rtl = lang === "ar";
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoomPoint, setZoomPoint] = useState<{ x: number; y: number } | null>(null);
  const zoomed = zoomPoint !== null;
  const { shot, group } = items[index];
  const count = items.length;
  function go(position: number) {
    setZoomPoint(null);
    onChange(position);
  }
  const previous = () => go((index - 1 + count) % count);
  const next = () => go((index + 1) % count);

  // Account for the unused space around an object-fit: contain image.
  function toggleZoom(event: MouseEvent<HTMLButtonElement>) {
    if (zoomed) return setZoomPoint(null);
    if (!event.detail || !viewport.current?.contains(event.currentTarget)) {
      return setZoomPoint({ x: 0.5, y: 0.5 });
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const scale = Math.min(rect.width / shot.width, rect.height / shot.height);
    setZoomPoint({
      x: 0.5 + (event.clientX - rect.left - rect.width / 2) / (scale * shot.width),
      y: 0.5 + (event.clientY - rect.top - rect.height / 2) / (scale * shot.height),
    });
  }

  useLayoutEffect(() => {
    const view = viewport.current!;
    if (zoomPoint) {
      view.scrollLeft = view.scrollWidth * zoomPoint.x - view.clientWidth / 2;
      view.scrollTop = view.scrollHeight * zoomPoint.y - view.clientHeight / 2;
    }
  }, [zoomPoint]);

  // Open as a modal dialog: the browser traps focus and treats the page behind it as inert.
  useLayoutEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    // Keep the current thumbnail in view, and fetch the neighbouring screenshots so stepping feels instant.
    strip.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
    for (const neighbour of [items[(index + 1) % count], items[(index - 1 + count) % count]]) {
      const image = new window.Image();
      image.src = neighbour.shot.src;
    }
  }, [index, items, count]);

  function handleKey(event: KeyboardEvent) {
    if (zoomed && event.key.startsWith("Arrow")) {
      viewport.current?.scrollBy({
        left: event.key === "ArrowLeft" ? -100 : event.key === "ArrowRight" ? 100 : 0,
        top: event.key === "ArrowUp" ? -100 : event.key === "ArrowDown" ? 100 : 0,
      });
      event.preventDefault();
      return;
    }
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) next();
    else if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) previous();
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(count - 1);
    else return;
    event.preventDefault();
  }

  function handleTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    // Only a mostly horizontal swipe changes the image, so vertical gestures are left alone.
    if (Math.abs(dx) > swipeDistance && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (rtl ? dx > 0 : dx < 0) next();
      else previous();
    }
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      data-landscape={shot.width > shot.height}
      aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onKeyDown={handleKey}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="lightbox-bar">
        <p className="lightbox-label">
          <span>{group}</span>
          <span className="lightbox-count">{index + 1} {t("of")} {count}</span>
        </p>
        <button type="button" className="icon-button zoom-toggle" onClick={toggleZoom} aria-label={t(zoomed ? "Fit to screen" : "Zoom in")}>
          {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
        </button>
        <button type="button" className="icon-button" onClick={onClose} aria-label={t("Close viewer")}>
          <X size={20} />
        </button>
      </div>
      <div
        className="lightbox-stage"
        onClick={event => { if (event.target === event.currentTarget) onClose(); }}
        onTouchStart={event => {
          touchStart.current = zoomed || event.touches.length !== 1 ? null : { x: event.touches[0].clientX, y: event.touches[0].clientY };
        }}
        onTouchEnd={handleTouchEnd}
      >
        <button type="button" className="lightbox-nav previous" onClick={previous} aria-label={t("Previous screenshot")}>
          <ChevronLeft size={24} />
        </button>
        <div
          ref={viewport}
          className="image-viewport" dir="ltr"
          data-zoomed={zoomed}
          onClick={event => { if (event.target === event.currentTarget) onClose(); }}
        >
          <button
            className="image-zoom"
            type="button"
            aria-label={t(zoomed ? "Fit to screen" : "Zoom in") + ". " + shot.alt}
            onClick={toggleZoom}
          >
            <Image
              key={shot.src}
              className="lightbox-image"
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={shot.alt}
              unoptimized
              loading="eager"
            />
          </button>
        </div>
        {!zoomed && <span className="zoom-hint" aria-hidden>{t("Tap a detail to zoom")}</span>}
        <button type="button" className="lightbox-nav next" onClick={next} aria-label={t("Next screenshot")}>
          <ChevronRight size={24} />
        </button>
      </div>
      <p className="lightbox-caption" aria-live="polite">
        <span className="sr-only">{t("Screenshot")} {index + 1} {t("of")} {count}: </span>
        {shot.caption}
      </p>
      <ol ref={strip} className="lightbox-strip" aria-label={t("All screenshots")}>
        {items.map((item, position) => (
          <li key={item.shot.src}>
            <button
              type="button"
              onClick={() => go(position)}
              aria-current={position === index ? "true" : undefined}
              aria-label={`${t("Screenshot")} ${position + 1}: ${item.shot.caption}`}
            >
              <Image src={item.shot.src} width={item.shot.width} height={item.shot.height} alt="" sizes="120px" quality={75} />
            </button>
          </li>
        ))}
      </ol>
    </dialog>
  );
}
