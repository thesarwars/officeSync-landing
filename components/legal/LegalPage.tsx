import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The shell every legal page renders through.
 *
 * A page supplies an ordered list of sections; this builds both the document and the table
 * of contents from that one list, so the sidebar can never fall out of step with the
 * headings — the failure mode of hand-written legal pages.
 *
 * These routes live in the `(home)` group, so they inherit the fixed navbar and the footer.
 * The `pt-[120px]` on the header and `scroll-mt-[96px]` on each section are what stop that
 * fixed header covering the content on load and on an anchor jump.
 */

export interface LegalSection {
  /** Anchor target — also the fragment the table of contents links to. */
  id: string;
  heading: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  /** One paragraph under the title, in plain language, before the legal register starts. */
  intro: ReactNode;
  effective: string;
  updated: string;
  sections: LegalSection[];
}

/**
 * Wraps a table so a narrow screen scrolls the table rather than the whole page —
 * `.legal-prose table` sets a `min-width` precisely so this stays readable instead of
 * collapsing into unreadable columns.
 */
export function LegalTable({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto">{children}</div>;
}

export default function LegalPage({
  title,
  intro,
  effective,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <article className="bg-white">
      <header className="border-b border-gray-100 bg-[#f8fafc] pt-[120px] pb-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
          <div className="max-w-[760px]">
            <span className="mb-4 block text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#2563eb]">
              Legal
            </span>
            <h1 className="text-[32px] font-black leading-[1.12] tracking-tight text-gray-900 sm:text-[40px] lg:text-[46px]">
              {title}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-gray-500">{intro}</p>
            <p className="mt-6 text-[13.5px] font-semibold text-gray-400">
              Effective {effective} · Last updated {updated}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-[96px] lg:self-start"
          >
            <h2 className="mb-4 text-[12px] font-black uppercase tracking-[0.15em] text-gray-900">
              On this page
            </h2>
            <ol className="space-y-2.5">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-2 text-[13.5px] font-medium leading-snug text-gray-500 transition-colors hover:text-[#2563eb]"
                  >
                    <span className="tabular-nums text-gray-300">{index + 1}.</span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-[760px]">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-[96px] border-t border-gray-100 py-10 first:border-t-0 first:pt-0"
              >
                <h2 className="mb-4 text-[22px] font-bold leading-snug tracking-tight text-gray-900">
                  <span className="mr-2 tabular-nums text-gray-300">{index + 1}.</span>
                  {section.heading}
                </h2>
                <div className="legal-prose">{section.body}</div>
              </section>
            ))}

            <p className="mt-10 rounded-xl border border-amber-100 bg-amber-50 px-5 py-4 text-[13.5px] italic leading-relaxed text-amber-800">
              This document is a good-faith description, in plain language, of how
              OfficeSyncPro works today. It is not legal advice. Have it reviewed by
              qualified counsel — and fill in every bracketed placeholder — before relying
              on it.
            </p>

            <Link
              href="/"
              className="mt-10 inline-flex items-center gap-2 text-[14px] font-semibold text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
            >
              ← Back to OfficeSyncPro
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
