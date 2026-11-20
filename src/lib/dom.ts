"use client";

/**
 * With cacheComponents, Next.js keeps up to 3 visited pages in the DOM, hidden with display:none
 * (React Activity). So ids like #top or #audit can exist more than once. Always look things up
 * on the page that is actually showing.
 */
export const isShown = (el: Element) => el.getClientRects().length > 0;

/** First element matching `selector` that is on the visible page. */
export function findVisible<T extends Element = HTMLElement>(selector: string): T | null {
  try {
    return Array.from(document.querySelectorAll<T>(selector)).find(isShown) ?? null;
  } catch {
    return null; // not a valid selector (e.g. "#1")
  }
}

/** The page shell an element belongs to (each page's SiteShell root has data-shell). */
export function shellOf(el: Element | null | undefined): ParentNode {
  return el?.closest("[data-shell]") ?? document;
}
