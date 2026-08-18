import FadeIn from "@/components/shared/FadeIn";
import { SIGN_UP_URL, demoRequestMailto } from "@/lib/site";

export default function BottomCTA() {
  return (
    <section className="relative w-full bg-[#020617] py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 relative z-10">
        <div className="text-center max-w-[900px] mx-auto">
          
          <FadeIn delay={0}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-white leading-[1.1] mb-8 tracking-tight">
              Stop letting important work <br className="hidden sm:block" />
              disappear <span className="text-[#2563eb]">inside email.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-[16px] sm:text-[18px] text-gray-400 leading-relaxed max-w-[700px] mx-auto mb-12 font-medium">
              Bring your emails, tasks, meetings, and projects together in one organized 
              workspace your team can actually rely on. Sign in with Outlook and get 
              started in minutes.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              {/* Anchors, not buttons — both leave the marketing site. `inline-flex` +
                  `justify-center` reproduce the box a `<button>` gave for free. */}
              <a
                href={SIGN_UP_URL}
                className="group relative inline-flex items-center justify-center px-8 py-5 bg-white text-gray-900 font-bold text-[17px] rounded-2xl shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_20px_40px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                <span className="flex items-center justify-center gap-2">
                  <span>🚀</span>
                  Start Your Free Trial
                </span>
              </a>
              <a
                href={demoRequestMailto()}
                className="inline-flex items-center justify-center px-8 py-5 bg-transparent text-white font-bold text-[17px] rounded-2xl border border-white/20 hover:bg-white/5 hover:border-white/30 transition-all duration-300 w-full sm:w-auto"
              >
                Schedule a Demo
              </a>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
