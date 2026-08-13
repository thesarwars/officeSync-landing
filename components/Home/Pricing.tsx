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
 * and nothing will fail to warn you. The yearly figures are 15% off twelve months at the
 * monthly rate, matching how the seed migration derives them:
 *   pro       $10/mo  -> round(1000 * 12 * 0.85) = 10200c = $102/yr
 *   business  $25/mo  -> round(2500 * 12 * 0.85) = 25500c = $255/yr
 */

/** Enterprise is negotiated, so its card sends the visitor to a person rather than a signup. */
const ENTERPRISE_CONTACT_EMAIL = "pm_atlas@quantumsoftwareinc.onmicrosoft.com";

interface PricingPlan {
  name: string;
  /** Badge label and tone, matching the in-app `PLAN_PRESENTATION` map keyed on plan code. */
  badge: string;
  badgeClass: string;
  /** Whole currency units. `null` means negotiated — rendered as "Custom". */
  monthly: number | null;
  /** The yearly line under the price. */
  yearlyNote: string;
  features: string[];
  cta: { label: string; href: string };
  /** One card is visually lifted, the same tier the in-app chooser highlights. */
  highlighted: boolean;
}

const PLANS: PricingPlan[] = [
  {
    name: "Free",
    badge: "FREE",
    badgeClass: "bg-amber-50 text-amber-600",
    monthly: 0,
    yearlyNote: "Free forever",
    features: [
      "3 team members",
      "1 project",
      "50 tasks",
      "1 GB storage",
      "No guest access",
      "Gantt charts",
      "90-day history",
    ],
    cta: { label: "Get started", href: "#" },
    highlighted: false,
  },
  {
    name: "Pro",
    badge: "PRO",
    badgeClass: "bg-[#2563eb] text-white",
    monthly: 10,
    yearlyNote: "or $102/year · save 15%",
    features: [
      "10 team members",
      "10 projects",
      "500 tasks",
      "5 GB storage",
      "10 guests (1 per project)",
      "Gantt charts",
      "Advanced search",
    ],
    cta: { label: "Get started", href: "#" },
    highlighted: true,
  },
  {
    name: "Business",
    badge: "BUSINESS",
    badgeClass: "bg-purple-50 text-purple-600",
    monthly: 25,
    yearlyNote: "or $255/year · save 15%",
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Unlimited tasks",
      "5 GB storage",
      "Unlimited guests",
      "Gantt charts",
      "Advanced search",
    ],
    cta: { label: "Get started", href: "#" },
    highlighted: false,
  },
  {
    name: "Enterprise",
    badge: "ADVANCE",
    badgeClass: "bg-green-50 text-green-600",
    monthly: null,
    yearlyNote: "Negotiated pricing",
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "Unlimited tasks",
      "Unlimited storage",
      "Unlimited guests",
      "Gantt charts",
      "Advanced search",
    ],
    cta: { label: "Contact us", href: `mailto:${ENTERPRISE_CONTACT_EMAIL}` },
    highlighted: false,
  },
];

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
  return (
    <section id="pricing" className="w-full py-24 lg:py-32 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="text-center max-w-[1000px] mx-auto mb-16 lg:mb-24">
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
              Start free, with no card and no trial countdown. Every plan shows its monthly
              and yearly price up front — pay yearly and save 15%.
            </p>
          </FadeIn>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch max-w-[1200px] mx-auto">
          {PLANS.map((plan, idx) => (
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

                {/* Price — monthly large, yearly directly beneath */}
                <div className="mt-6 flex items-end gap-1.5">
                  <span
                    className={`text-[40px] font-black leading-none ${
                      plan.highlighted ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.monthly === null ? "Custom" : `$${plan.monthly}`}
                  </span>
                  {/* No cycle suffix on a negotiated plan — "Custom /month" reads as a rate. */}
                  {plan.monthly !== null && (
                    <span
                      className={`mb-1 text-[15px] font-medium ${
                        plan.highlighted ? "text-white/60" : "text-gray-400"
                      }`}
                    >
                      /month
                    </span>
                  )}
                </div>
                <p
                  className={`mt-2 text-[13.5px] font-semibold ${
                    plan.highlighted ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {plan.yearlyNote}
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
                  href={plan.cta.href}
                  className={`mt-8 flex h-12 w-full items-center justify-center rounded-lg text-[14px] font-bold tracking-wide transition-colors duration-200 ${
                    plan.highlighted
                      ? "bg-white text-gray-950 hover:bg-gray-100"
                      : "bg-[#2563eb] text-white hover:bg-[#1d4ed8] active:bg-[#1e40af]"
                  }`}
                >
                  {plan.cta.label}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
