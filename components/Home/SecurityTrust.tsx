const SECURITY_FEATURES = [
  {
    title: "Microsoft Identity Integration",
    subtitle: "Sign in with your existing Microsoft account — no separate password needed",
    icon: (
      <svg className="w-5 h-5 text-[#2dd4bf]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    title: "Isolated Organization Workspaces",
    subtitle: "Your data is completely separate from other organizations",
    icon: (
      <svg className="w-5 h-5 text-[#2dd4bf]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    title: "Role-Based Permissions",
    subtitle: "Control who sees what across every project and team",
    icon: (
      <svg className="w-5 h-5 text-[#2dd4bf]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "No Installation Required",
    subtitle: "Sign in with Outlook and get started immediately",
    icon: (
      <svg className="w-5 h-5 text-[#2dd4bf]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function SecurityTrust() {
  return (
    <section id="security" className="relative w-full bg-[#020617] py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#2dd4bf]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side: Copy */}
          <div className="flex-1 w-full max-w-[580px]">
            <FadeIn delay={0}>
              <div className="inline-flex items-center rounded-full px-4 py-1.5 mb-8 bg-[#134e4a]/30 border border-[#2dd4bf]/20">
                <span className="text-[12px] md:text-[13px] font-bold text-[#2dd4bf] tracking-wider uppercase">
                  Security & Trust
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-white leading-[1.1] mb-8">
                Built on secure Microsoft <br className="hidden lg:block" />
                authentication.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-[16px] sm:text-[18px] text-gray-400 leading-relaxed mb-10 font-medium">
                OfficeSyncPro integrates directly with Microsoft Identity and Outlook, 
                ensuring secure authentication and reliable data protection. Each 
                organization workspace is isolated and controlled through role-based 
                permissions. Your team&apos;s information stays safe and organized.
              </p>
            </FadeIn>
          </div>

          {/* Right Side: Security Features Stack */}
          <div className="flex-1 w-full max-w-[620px]">
            <div className="space-y-4">
              {SECURITY_FEATURES.map((feature, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className="group relative flex items-center gap-6 p-6 sm:p-7 rounded-[20px] bg-white/3 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-white/3 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-[#2dd4bf]/30 transition-colors">
                      {feature.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[17px] sm:text-[18px] font-black text-white mb-1.5 tracking-tight group-hover:text-[#2dd4bf] transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-[14px] sm:text-base text-gray-500 font-medium leading-relaxed">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
