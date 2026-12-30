import type { ReactNode } from "react";

/**
 * Ads/sponsor rails removed (2026-12). Keep the export so existing pages
 * that wrap content still compile; it is a no-op layout passthrough.
 */
export function SponsorAdFrame({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
