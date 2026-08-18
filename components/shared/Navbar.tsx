"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

import { SIGN_IN_URL } from "@/lib/site";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "HOW IT WORKS", href: "#how-it-works" },
  { label: "FEATURES", href: "#features" },
  { label: "PRICING", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("HOME");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The nav is shared with the legal pages, where none of the `#section` targets exist. On
  // those routes the links have to become real navigations back to the home page rather than
  // scroll gestures, or every item silently does nothing.
  const isHome = usePathname() === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      // Must stay in step with NAV_LINKS: this map is what lights the active underline
      // as the page scrolls, so a nav entry missing from here renders but never activates.
      const sectionMap: Record<string, string> = {
        home: "HOME",
        features: "FEATURES",
        "how-it-works": "HOW IT WORKS",
        pricing: "PRICING",
        faq: "FAQ",
      };

      for (const [id, label] of Object.entries(sectionMap)) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(label);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /** `#features` on the home page, `/#features` anywhere else. */
  const sectionHref = (href: string) => (isHome ? href : `/${href}`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    setMenuOpen(false);
    // Off the home page there is nothing to scroll to — let the browser follow `/#features`
    // and land on the section after the home page loads.
    if (!isHome) return;
    e.preventDefault();
    setActiveSection(label);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">

        {/* ── Desktop: Logo LEFT · Nav + CTA RIGHT ── */}
        <div className="hidden lg:flex items-center justify-between h-[68px]">

          {/* Logo — far left */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/assets/navLogo.png"
              alt="OfficeSyncPro Logo"
              width={220}
              height={48}
              priority
              className="h-[60px] w-auto object-contain"
            />
          </Link>

          {/* Nav links + CTA — grouped on the RIGHT */}
          <div className="flex items-center">
            <nav className="flex items-center">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = activeSection === label;
                return (
                  <a
                    key={label}
                    href={sectionHref(href)}
                    onClick={(e) => handleNavClick(e, href, label)}
                    className={`relative px-4 lg:px-5 pb-[22px] pt-[22px] text-[13px] font-semibold tracking-wider transition-colors duration-200 leading-none whitespace-nowrap ${
                      isActive
                        ? "text-gray-900"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span
                        className="absolute bottom-2 left-1/2 -translate-x-1/2 h-[2.5px] rounded-full bg-gray-900"
                        style={{ width: "calc(100% - 16px)" }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* CTA button – immediately after nav links. Cross-origin: the app is a
                separate deployment, so this is a plain anchor, not a route. */}
            <a
              href={SIGN_IN_URL}
              className="ml-6 bg-[#2563eb] hover:bg-[#1d4ed8] active:bg-[#1e40af] text-white text-[13px] font-bold tracking-widest px-6 py-[11px] rounded-lg transition-colors duration-200 whitespace-nowrap"
            >
              LOGIN
            </a>
          </div>
        </div>

        {/* ── Mobile bar ── */}
        <div className="lg:hidden flex items-center justify-between h-[64px]">
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/navLogo.png"
              alt="OfficeSyncPro Logo"
              width={180}
              height={40}
              priority
              className="h-[48px] w-auto object-contain"
            />
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex flex-col justify-center items-center w-9 h-9 gap-[5px]"
            aria-label="Toggle menu"
          >
            <span className={`block h-[2px] w-6 bg-gray-700 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] bg-gray-700 transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : "w-5"}`} />
            <span className={`block h-[2px] w-6 bg-gray-700 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="flex flex-col px-4 py-3 gap-1">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === label;
            return (
              <a
                key={label}
                href={sectionHref(href)}
                onClick={(e) => handleNavClick(e, href, label)}
                className={`px-3 py-3 text-[13px] font-semibold tracking-wider rounded-lg transition-colors ${
                  isActive
                    ? "text-gray-900 bg-gray-50"
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                {label}
              </a>
            );
          })}
          <a
            href={SIGN_IN_URL}
            className="mt-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[13px] font-bold tracking-widest px-5 py-3 rounded-lg text-center"
          >
            LOGIN
          </a>
        </nav>
      </div>
    </header>
  );
}