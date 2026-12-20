"use client";

import { useLocale } from "./i18n/use-locale";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Rotate3d } from "lucide-react";
import { mountSculpture } from "./sculpture";

export function HeroArt() {
  const { t } = useLocale();
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof mountSculpture>>(undefined);
  const drag = useRef<{x: number; y: number} | null>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const element = canvas.current!;
    function start() {
      engine.current = mountSculpture(element, preference.matches);
      setReady(!!engine.current);
      setPaused(preference.matches);
    }
    function stop() {
      engine.current?.dispose();
      engine.current = undefined;
      element.style.opacity = "0";
      setReady(false);
    }
    function onLoss(event: Event) {
      event.preventDefault();
      stop();
    }
    function update() {
      engine.current?.pause(preference.matches);
      setPaused(preference.matches);
    }
    start();
    preference.addEventListener("change", update);
    element.addEventListener("webglcontextlost", onLoss);
    element.addEventListener("webglcontextrestored", start);
    return () => {
      preference.removeEventListener("change", update);
      element.removeEventListener("webglcontextlost", onLoss);
      element.removeEventListener("webglcontextrestored", start);
      stop();
    };
  }, []);

  return (
    <div className="visual">
      <div className="sculpture">
        <canvas
          ref={canvas}
          aria-label={t("A knot woven from flowing particles. Use the arrow keys to rotate.")}
          role="img"
          tabIndex={ready ? 0 : -1}
          onKeyDown={(event) => {
            const directions: Record<string, [number, number]> = {
              ArrowUp: [0, 0.18], ArrowDown: [0, -0.18], ArrowLeft: [-0.18, 0], ArrowRight: [0.18, 0],
            };
            const direction = directions[event.key];
            if (!direction) return;
            event.preventDefault();
            engine.current?.rotate(...direction);
          }}
          onPointerDown={(event) => {
            if (!ready || !event.isPrimary) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerMove={(event) => {
            if (!drag.current || !event.isPrimary) return;
            engine.current?.rotate((drag.current.x - event.clientX) * 0.009, (drag.current.y - event.clientY) * 0.009);
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onLostPointerCapture={() => { drag.current = null; }}
        />
      </div>
      {ready && (
        <div className="art-controls flex items-center gap-4">
          <span className="inline-flex items-center gap-2"><Rotate3d size={16} /> {t("Drag to rotate")}</span>
          <button
            type="button"
            className="icon-button"
            aria-label={t(paused ? "Play animation" : "Pause animation")}
            onClick={() => {
              engine.current?.pause(!paused);
              setPaused(!paused);
            }}
          >
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          </button>
        </div>
      )}
    </div>
  );
}
