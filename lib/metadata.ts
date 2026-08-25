import type { Metadata } from "next";

import { PRODUCT_NAME } from "@/lib/legal";

/**
 * The site's shared metadata, and the helper each page uses to declare its own.
 *
 * This lives outside `app/layout.tsx` because of how Next merges metadata: objects exported
 * from the segments of a route are merged **shallowly**, so a page that sets `openGraph` at
 * all replaces the root layout's copy of it wholesale — `siteName`, `type` and `locale`
 * included. Anything shared therefore has to be spread into each page rather than inherited,
 * which means it needs a home both the layout and the pages can import.
 */

/**
 * What a visitor, a search result and a shared link all show for `/`. Kept under ~60
 * characters before the em dash so a search result does not truncate mid-word.
 */
export const SITE_TITLE = `${PRODUCT_NAME} — Outlook email, projects and tasks in one workspace`;

/** ~155 characters: long enough to be useful, short enough to survive a search snippet. */
export const SITE_DESCRIPTION =
  "OfficeSyncPro turns scattered Outlook emails into organized projects and actionable tasks, so your team always knows what needs to happen next.";

/** The Open Graph fields that are true of every page. Spread, never inherited. */
export const SITE_OPEN_GRAPH = {
  type: "website",
  siteName: PRODUCT_NAME,
  locale: "en_US",
} satisfies Metadata["openGraph"];

/**
 * Metadata for a page below the root layout.
 *
 * `title` is the bare page name — the root layout's `title.template` appends the product
 * name. The social titles cannot use that template (it only applies to `<title>`), so they
 * are built here to match what the tab says.
 *
 * `path` is root-relative; `metadataBase` in the root layout turns it into an absolute URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} · ${PRODUCT_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...SITE_OPEN_GRAPH, url: path, title: socialTitle, description },
    twitter: { card: "summary", title: socialTitle, description },
  };
}
