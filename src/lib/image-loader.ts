"use client";

/**
 * Unsplash resizes images on its own CDN, so request the exact width from
 * Unsplash instead of proxying through the Next.js image optimizer.
 * Local images in /public are served as-is (the width param is ignored).
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  return `${src}?w=${width}`;
}
