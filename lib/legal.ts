/**
 * The details the three legal pages have to agree on.
 *
 * Kept in one module for a practical reason: the pages are drafts, and the bracketed values
 * below are the ones counsel has to supply before launch. Filling them in is a single edit
 * here rather than a search across three long documents.
 */

/**
 * Placeholder for the real trading entity, which has not been settled yet. Both are widened
 * to `string` deliberately: once the real name lands they will differ, and literal types
 * would make the comparison in `ENTITY_DEFINED_TERMS` below a compile error.
 */
export const LEGAL_ENTITY: string = "Office Sync";

/** Used after the first mention, where repeating the full entity name reads badly. */
export const LEGAL_ENTITY_SHORT: string = "Office Sync";

/**
 * The parenthetical that introduces the defined terms on first mention. While the short name
 * and the full name are the same string, quoting it twice reads as a mistake — so the alias
 * only appears once there is actually an alias to introduce.
 */
export const ENTITY_DEFINED_TERMS =
  LEGAL_ENTITY_SHORT === LEGAL_ENTITY
    ? "(“we”, “us”)"
    : `(“${LEGAL_ENTITY_SHORT}”, “we”, “us”)`;

export const PRODUCT_NAME = "OfficeSyncPro";

export const MARKETING_DOMAIN = "officesyncpro.com";

export const APP_DOMAIN = "app.officesyncpro.com";

/** Sales, support, privacy and legal notices all reach the same inbox today. */
export const LEGAL_CONTACT_EMAIL = "pm_atlas@quantumsoftwareinc.onmicrosoft.com";

// ── To be supplied ──────────────────────────────────────────────────────────────
export const REGISTERED_ADDRESS = "[REGISTERED ADDRESS]";
export const GOVERNING_JURISDICTION = "[GOVERNING JURISDICTION]";
export const HOSTING_PROVIDER = "[HOSTING PROVIDER]";
export const HOSTING_REGION = "[HOSTING REGION]";
export const DPO_CONTACT = "[DPO NAME AND CONTACT, IF APPOINTED]";
export const ARTICLE_27_REPRESENTATIVE = "[EU/UK REPRESENTATIVE, IF APPOINTED]";
// ────────────────────────────────────────────────────────────────────────────────

export const EFFECTIVE_DATE = "18 August 2026";
export const UPDATED_DATE = "18 August 2026";
