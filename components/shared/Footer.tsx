import Image from "next/image";
import Link from "next/link";

import { CONTACT_EMAIL } from "@/lib/site";

// The footer renders on the legal pages too, where none of the home page's sections exist.
// Root-relative fragments (`/#features`) resolve from any route — including the home page
// itself, where Next treats them as a same-page hash — so they replace the bare `#features`
// links that used to no-op everywhere but `/`.
const FOOTER_LINKS = [
  {
    title: "PRODUCT",
    links: [
      { name: "Features", href: "/#features" },
      { name: "How It Works", href: "/#how-it-works" },
      { name: "Product Walkthrough", href: "/#walkthrough" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { name: "About Us", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Contact", href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms-of-service" },
      { name: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

// Hidden until there are real profiles to point at — every one of these was an href="#",
// so the row advertised social presence that does not exist yet. Kept rather than deleted
// so restoring it is uncommenting two blocks, here and in the brand column below.
// const SOCIAL_LINKS = [
//   { icon: "/assets/facebook.png", label: "Facebook", href: "#" },
//   { icon: "/assets/instagram.png", label: "Instagram", href: "#" },
//   { icon: "/assets/youtube.png", label: "YouTube", href: "#" },
// ];

export default function Footer() {
  return (
    <footer className="bg-[#f8fbfa] pt-24 pb-12 border-t border-gray-100 ">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-20">
          
          {/* Brand Column */}
          <div className="flex-1 max-w-[340px]">
            <Link href="/" className="inline-block mb-2">
              <Image
                src="/assets/navLogo.png"
                alt="OfficeSyncPro Footer Logo"
                width={170}
                height={50}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              The only workspace that connects your email conversations directly
              to your project execution. Stop digging and start doing.
            </p>

            {/* Social Links — hidden with SOCIAL_LINKS above until the accounts exist.
            <div className="flex items-center gap-4 mt-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:border-[#2563eb]/30 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <div className="relative w-5 h-5 grayscale group-hover:grayscale-0 transition-all duration-300">
                    <Image
                      src={social.icon}
                      alt={social.label}
                      fill
                      className="object-contain"
                    />
                  </div>
                </Link>
              ))}
            </div>
            */}
          </div>

          {/* Links Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-12">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h4 className="text-[13px] font-black text-gray-900 uppercase tracking-[0.15em] mb-6">
                  {group.title}
                </h4>
                <ul className="space-y-4">
                  {group.links.map((link) => {
                    const className =
                      "text-[15px] text-gray-500 hover:text-[#2563eb] transition-colors font-medium";
                    // `next/link` exists to route; a mailto: has nothing to route to, and
                    // the rest of the site already uses plain anchors for links that leave
                    // it.
                    return (
                      <li key={link.name}>
                        {link.href.startsWith("mailto:") ? (
                          <a href={link.href} className={className}>
                            {link.name}
                          </a>
                        ) : (
                          <Link href={link.href} className={className}>
                            {link.name}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-dashed border-gray-200 flex flex-col md:flex-row items-center justify-center ">
          <p className="text-[14px] text-gray-400 font-medium tracking-tight">
            © {new Date().getFullYear()} OfficeSyncPro. All rights reserved.
          </p>
          {/* <div className="flex items-center gap-8">
            <Link href="#" className="text-[14px] text-gray-400 hover:text-gray-900 transition-colors font-medium">
              Privacy Settings
            </Link>
            <Link href="#" className="text-[14px] text-gray-400 hover:text-gray-900 transition-colors font-medium">
              Status System
            </Link>
          </div> */}
        </div>

      </div>
    </footer>
  );
}
