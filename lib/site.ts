/**
 * Where the product lives, and who to write to.
 *
 * The marketing site is a separate deployment from the app, so every call to action here is
 * a cross-origin link rather than a route. Five components need the same host, which is why
 * it lives here rather than beside any one of them.
 *
 * `NEXT_PUBLIC_*` is substituted by `next build`, not read at runtime — an image is frozen
 * with whatever was set when it was built. `Dockerfile` declares it as a build arg and
 * `docker-compose.yml` passes one; the fallback below is what a plain `pnpm dev` with no env
 * file gets.
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.officesyncpro.com";

/**
 * Where this marketing site itself is served. Fixed rather than env-driven on purpose: it is
 * the canonical origin every page declares to crawlers and social scrapers, so a preview
 * deployment of this same site should still point them at production rather than at itself.
 * `www.officesyncpro.com` 301s here, so the apex is the canonical form.
 */
export const SITE_URL = "https://officesyncpro.com";

/** Sales and enterprise enquiries — the demo request and the Enterprise pricing card. */
export const CONTACT_EMAIL = "pm_atlas@quantumsoftwareinc.onmicrosoft.com";

/**
 * Sign-in. The app's proxy bounces an unauthenticated visitor from `/` to
 * `/login?redirectTo=%2F`, so the bare origin is the right target for a "Login" control.
 */
export const SIGN_IN_URL = APP_URL;

/**
 * Sign-up. Used by every "free trial" control and by the Free pricing card. Deliberately not
 * the bare origin: that redirects to the sign-in screen, which reads as a contradiction under
 * a button promising a new trial. `/signup` serves directly.
 */
export const SIGN_UP_URL = `${APP_URL}/signup`;

/** Opens the visitor's mail client with the subject already filled in. */
export const demoRequestMailto = (): string =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("OfficeSyncPro demo request")}`;

/**
 * A paid plan's checkout link. `/subscribe` is the app's interstitial: it signs the visitor
 * up if they are new, waits for onboarding to finish, checks they are not already paying,
 * and only then hands off to Stripe. `plan` has to match `plans.code` in the database.
 */
export const checkoutUrl = (
  plan: "pro" | "business",
  interval: "month" | "year",
): string => `${APP_URL}/subscribe?plan=${plan}&interval=${interval}`;
