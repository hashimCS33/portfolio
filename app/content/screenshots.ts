import type { Platform, Screenshot } from "./types";

// Every optimized copy keeps the size of its original capture.
const sizes: Record<Platform, { width: number; height: number }> = {
  web: { width: 1920, height: 1080 },
  mobile: { width: 1080, height: 2400 },
};

/** Returns a helper that builds screenshot entries for one project's folder in public/projects. */
export function screenshots(slug: string, platform: Platform) {
  return (file: string, alt: string, caption: string): Screenshot => ({
    src: `/projects/${slug}/${file}.webp`,
    ...sizes[platform],
    alt,
    caption,
  });
}
