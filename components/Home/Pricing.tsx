"use client";

import { useRef, useState } from "react";
import FadeIn from "@/components/shared/FadeIn";

/**
 * Where these numbers come from
 * -----------------------------
 * Static by design — this section makes no API call. The figures are transcribed from
 * the plan catalog the product actually sells: `backend/drizzle/0029_seed_plans.sql`,
 * which seeds the `plans` table that both the in-app plan chooser and the back-office
 * catalog read. Prices there are stored in **cents**; they are written here in whole
 * currency units.
 *
 * The bullet lists are not marketing copy either. They reproduce, in order, what
 * `buildPlanFeatures()` derives from each plan's `limits` on the in-app cards — caps
 * first (members, projects, tasks, storage, guests), then whichever feature flags are
 * on, then history retention, capped at seven lines. A visitor therefore reads the same
 * seven lines a customer sees after signing in.
 *
 * Because it is a transcription, it can drift. If a price or a limit changes in the back
 * office, this file has to be edited to match — there is no mechanism that will do it,
 * and nothing will fail to warn you.
 *
 * Only the two raw prices are stored per plan. Everything shown — the yearly saving, the
 * per-month equivalent of a yearly plan — is derived from them below, so editing a price
 * cannot leave a stale "save 15%" claim next to it.
 *
 * `code` is the one field that is not cosmetic: it is sent to the app as `?plan=`, looked
 * up against `plans.code`, and turned into a Stripe price. Renaming a tier here without
 * renaming it in the database breaks checkout for that card.
 */

/** Enterprise is negotiated, so its card sends the visitor to a person rather than a signup. */
const ENTERPRISE_CONTACT_EMAIL = "pm_atlas@quantumsoftwareinc.onmicrosoft.com";

/**
 * Where the product lives. This is a separate deployment from the marketing site, so every
 * CTA is a cross-origin link rather than a route.
 *
 * `NEXT_PUBLIC_*` values are inlined by `next build`, so this is fixed per image — the
 * Dockerfile takes it as a build arg (docker-compose.yml already passes one) and stage is
 * the fallback for a local `pnpm dev` with no env file.
 */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://stage.officesyncpro.com";

type BillingCycle = "monthly" | "yearly";

const CYCLES: { value: BillingCycle; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

type PlanCode = "free" | "pro" | "business" | "enterprise";

interface PricingPlan {
  name: string;
  /** Must match `plans.code` in the database — it is what the CTA sends to the app. */
  code: PlanCode;
  /** Badge label and tone, matching the in-app `PLAN_PRESENTATION` map keyed on plan code. */
  badge: string;
  badgeClass: string;
  /** Whole currency units. `null` on both means negotiated — rendered as "Custom". */
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  features: string[];
  ctaLabel: string;
  /** One card is visually lifted, the same tier the in-app chooser highlights. */
  highlighted: boolean;
}

const PLANS: PricingPlan[] = [
  {
    name: "Free",
    code: "free",
    badge: "FREE",
    badgeClass: "bg-amber-50 text-amber-600",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "3 team members",
      "1 project",
      "50 tasks",
      "1 GB storage",
      "No guest access",
      "Gantt charts",
      "90-day history",
    ],
    ctaLabel: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    code: "pro",
    badge: "PRO",
    badgeClass: "bg-[#2563eb] text-white",
    monthlyPrice: 10,
    yearlyPrice: 102,
    features: [
      "10 team members",
      "10 projects",
      "500 tasks",
      "5 GB storage",
      "10 guests (1 per project)",
      "Gantt charts",
      "Advanced search",
    ],
    ctaLabel: "Get started",
    highlighted: true,
  },
  {
    name: "Business",
    code: "business",
    badge: "BUSINESS",
    badgeClass: "bg-purple-50 text-purple-600",
    monthlyPrice: 25,
    yearlyPrice: 255,
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Unlimited tasks",
      "5 GB storage",
      "Unlimited guests",
      "Gantt charts",
      "Advanced search",
    ],
    ctaLabel: "Get started",
    highlighted: false,
  },
  {
    name: "Enterprise",
    code: "enterprise",
    badge: "ADVANCE",
    badgeClass: "bg-green-50 text-green-600",
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Unlimited tasks",
      "Unlimited storage",
      "Unlimited guests",
      "Gantt charts",
      "Advanced search",
    ],
    ctaLabel: "Contact us",
    highlighted: false,
  },
];

/**
 * Where a card's CTA sends the visitor.
 *
 * Free has no Stripe price, so it is a plain signup — the workspace is provisioned on Free
 * at the end of onboarding, and no payment page is involved. Pro and Business carry the
 * selected billing cycle into the app's `/subscribe` route, which resolves the customer's
 * state (sign them up, finish onboarding, check they aren't already paying) before handing
 * off to Stripe Checkout. Enterprise is negotiated, so it opens an email.
 */
const ctaHref = (plan: PricingPlan, cycle: BillingCycle): string => {
  if (plan.code === "enterprise") return `mailto:${ENTERPRISE_CONTACT_EMAIL}`;
  if (plan.code === "free") return `${APP_URL}/signup`;
  return `${APP_URL}/subscribe?plan=${plan.code}&interval=${cycle === "yearly" ? "year" : "month"}`;
};

/** `$8.50`, but `$102` rather than `$102.00` — cents only appear when they exist. */
const money = (amount: number): string =>
  Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;

/**
 * The saving from paying yearly, derived rather than asserted. A hardcoded "save 15%"
 * would survive a price edit that made it untrue; this returns null when the yearly
 * price is not actually cheaper, so the badge simply does not render.
 */
const yearlySavingPercent = (plan: PricingPlan): number | null => {
  if (plan.monthlyPrice === null || plan.yearlyPrice === null) return null;
  const fullYear = plan.monthlyPrice * 12;
  if (fullYear <= 0 || plan.yearlyPrice >= fullYear) return null;
  return Math.round((1 - plan.yearlyPrice / fullYear) * 100);
};

/** The headline price and the qualifying line beneath it, for the selected cycle. */
function priceFor(plan: PricingPlan, cycle: BillingCycle) {
  if (plan.monthlyPrice === null || plan.yearlyPrice === null) {
    // No cycle suffix on a negotiated plan — "Custom /month" reads as a rate.
    return { headline: "Custom", suffix: null, note: "Negotiated pricing" };
  }

  const saving = yearlySavingPercent(plan);

  if (cycle === "yearly") {
    return {
      headline: money(plan.yearlyPrice),
      suffix: "/year",
      // The per-month equivalent is the number a visitor compares against the monthly
      // tab, so it is spelled out rather than left as arithmetic for them to do.
      note:
        plan.yearlyPrice === 0
          ? "Free forever"
          : `${money(plan.yearlyPrice / 12)}/month, billed yearly`,
    };
  }

  return {
    headline: money(plan.monthlyPrice),
    suffix: "/month",
    note:
      plan.yearlyPrice === 0
        ? "Free forever"
        : `${money(plan.yearlyPrice)} billed yearly${saving !== null ? ` · save ${saving}%` : ""}`,
  };
}

/** The largest saving on offer, for the label on the Yearly tab. */
const HEADLINE_SAVING = Math.max(
  ...PLANS.map((plan) => yearlySavingPercent(plan) ?? 0),
);

function CheckIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

export default function Pricing() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * Arrow keys move between tabs, which is what makes this a tab system rather than two
   * buttons wearing tab roles: a keyboard user reaches the tablist once, then arrows
   * across it. Focus follows selection, so the panel updates as they move.
   */
  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (delta === 0) return;
    event.preventDefault();
    const next = (index + delta + CYCLES.length) % CYCLES.length;
    setCycle(CYCLES[next].value);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="pricing" className="w-full py-24 lg:py-32 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="text-center max-w-[1000px] mx-auto mb-12 lg:mb-16">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              Pricing
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] mb-8">
              Simple pricing that grows with you
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[650px] mx-auto">
              Start free, with no card and no trial countdown. Switch between monthly and
              yearly below — paying yearly saves you {HEADLINE_SAVING}%.
            </p>
          </FadeIn>
        </div>

        {/* Cycle tabs */}
        <FadeIn delay={0.25}>
          <div className="flex justify-center mb-12 lg:mb-16">
            <div
              role="tablist"
              aria-label="Billing cycle"
              className="inline-flex items-center gap-1 rounded-full bg-gray-100 p-1.5"
            >
              {CYCLES.map(({ value, label }, index) => {
                const isActive = cycle === value;
                return (
                  <button
                    key={value}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`pricing-tab-${value}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls="pricing-panel"
                    // Only the selected tab is in the tab order; arrow keys move within.
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setCycle(value)}
                    onKeyDown={(e) => onTabKeyDown(e, index)}
                    className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-bold tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "bg-white text-gray-900 shadow-sm"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {label}
                    {value === "yearly" && HEADLINE_SAVING > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          isActive
                            ? "bg-green-50 text-green-600"
                            : "bg-white/70 text-gray-500"
                        }`}
                      >
                        SAVE {HEADLINE_SAVING}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Plan cards */}
        <div
          id="pricing-panel"
          role="tabpanel"
          aria-labelledby={`pricing-tab-${cycle}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch max-w-[1200px] mx-auto"
        >
          {PLANS.map((plan, idx) => {
            const { headline, suffix, note } = priceFor(plan, cycle);
            return (
              <FadeIn key={plan.name} delay={idx * 0.08} className="h-full">
                <div
                  className={`relative flex flex-col h-full rounded-2xl p-7 transition-shadow duration-300 ${
                    plan.highlighted
                      ? "bg-gray-950 text-white shadow-xl lg:-mt-2 lg:mb-2"
                      : "bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm"
                  }`}
                >
                  {/* Name + badge */}
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`text-[19px] font-bold ${
                        plan.highlighted ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider ${plan.badgeClass}`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  {/* Price — follows the selected tab */}
                  <div className="mt-6 flex items-end gap-1.5">
                    <span
                      className={`text-[40px] font-black leading-none ${
                        plan.highlighted ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {headline}
                    </span>
                    {suffix && (
                      <span
                        className={`mb-1 text-[15px] font-medium ${
                          plan.highlighted ? "text-white/60" : "text-gray-400"
                        }`}
                      >
                        {suffix}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-[13.5px] font-semibold ${
                      plan.highlighted ? "text-white/70" : "text-gray-500"
                    }`}
                  >
                    {note}
                  </p>

                  <div
                    className={`my-7 h-px w-full ${
                      plan.highlighted ? "bg-white/15" : "bg-gray-100"
                    }`}
                  />

                  {/* Features — the same seven lines the in-app card derives from `limits` */}
                  <ul className="flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckIcon
                          className={`mt-0.5 h-[17px] w-[17px] shrink-0 ${
                            plan.highlighted ? "text-white/50" : "text-[#2563eb]"
                          }`}
                        />
                        <span
                          className={`text-[14.5px] font-medium leading-snug ${
                            plan.highlighted ? "text-white/85" : "text-gray-600"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={ctaHref(plan, cycle)}
                    aria-label={`${plan.ctaLabel} with the ${plan.name} plan`}
                    className={`mt-8 flex h-12 w-full items-center justify-center rounded-lg text-[14px] font-bold tracking-wide transition-colors duration-200 ${
                      plan.highlighted
                        ? "bg-white text-gray-950 hover:bg-gray-100"
                        : "bg-[#2563eb] text-white hover:bg-[#1d4ed8] active:bg-[#1e40af]"
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
