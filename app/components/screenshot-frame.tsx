import Image from "next/image";
import type { Platform, Screenshot } from "../content/types";

type FrameProps = {
  shot: Screenshot;
  platform: Platform;
  sizes: string;
  eager?: boolean;
};

export function ScreenshotFrame({ shot, platform, sizes, eager }: FrameProps) {
  return (
    <span className={platform === "mobile" ? "phone-frame" : "desktop-frame"}>
      <Image
        className="shot-image"
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        quality={85}
        loading={eager ? "eager" : "lazy"}
      />
    </span>
  );
}
