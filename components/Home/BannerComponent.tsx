import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/shared/FadeIn";

export default function BannerComponent() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
     

      {/* Main Surface - very light neutral base */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(to right, #f2faf8 0%, #ffffff 50%, #f7faff 100%)"
        }}
      />

      {/* Soft Mint Bloom - Starts from far left, fades out mid-banner */}
      <div
        className="absolute top-0 -left-[10%] w-[55%] h-full -z-10 pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(ellipse at 0% 50%, #a7f3d0 0%, #d1fae5 55%, transparent 100%)",
          filter: "blur(110px)"
        }}
      />

      {/* Focused Blue Glow - Concentrated around the banner image only */}
      <div
        className="absolute right-[2%] top-[15%] w-[55%] h-[75%] -z-10 pointer-events-none opacity-35"
        style={{
          background: "radial-gradient(circle at 70% 50%, #bfdbfe 0%, #dbeafe 65%, transparent 100%)",
          filter: "blur(130px)"
        }}
      />

      {/* ── Content ── */}
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-14 pt-[80px] md:pt-[100px]">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 md:gap-12 py-10 sm:py-16 lg:py-20 xl:py-24">

          {/* ── Left: Text Content ── */}
          <div className="flex-1 w-full max-w-[600px] text-center lg:text-left">

            {/* "Now Live" badge */}
            <FadeIn delay={0}>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-[7px] mb-6 md:mb-8"
                style={{
                  border: "1px solid #93c5fd",
                  backgroundColor: "rgba(219, 234, 254, 0.45)",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#3b82f6] shrink-0" />
                <span className="text-[12px] sm:text-[13px] text-[#2563eb] font-semibold tracking-wide">
                  Now Live — Free to Start
                </span>
              </div>
            </FadeIn>

            {/* H1 */}
            <FadeIn delay={0.1}>
              <h1
                className="font-black tracking-tight text-gray-900 mb-6 leading-[1.1] 
                           text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] "
              >
                <span className="sm:whitespace-nowrap">Turn scattered emails</span>
                <br className="hidden sm:block" />
                into{" "}
                <span className="text-[#2563eb]">organized</span>
                <br className="hidden sm:block" />
                <span className="text-[#2563eb]">projects</span>
                {" "}and
                <br className="hidden sm:block" />
                actionable tasks.
              </h1>
            </FadeIn>

            {/* Sub-copy */}
            <FadeIn delay={0.2}>
              <p className="text-[14px] sm:text-[15.5px] text-gray-500 leading-relaxed mb-8 md:mb-10 max-w-[480px] mx-auto lg:mx-0">
                OfficeSyncPro connects your Outlook emails, meetings, and team
                collaboration into one workspace, so your team always knows what
                needs to happen next.
              </p>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">

              {/* Primary */}
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] active:bg-[#1e40af] 
                           text-white font-bold rounded-lg transition-colors duration-200 w-full sm:w-auto
                           text-[14px] sm:text-[15px] px-6 sm:px-7 py-[12px] sm:py-[14px] whitespace-nowrap lg:text-[13px] xl:text-[15px]"
                style={{ boxShadow: "0 4px 18px rgba(37,99,235,0.22)" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-[18px] h-[18px] shrink-0"
                >
                  <path d="M11.983 1.907a.75.75 0 0 0-1.292-.657l-8.5 9.5A.75.75 0 0 0 2.75 12h6.572l-1.305 6.093a.75.75 0 0 0 1.292.657l8.5-9.5A.75.75 0 0 0 17.25 8h-6.572l1.305-6.093Z" />
                </svg>
                Start Free Trial
              </Link>

              {/* Secondary */}
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-gray-50 
                           text-gray-800 font-semibold rounded-lg transition-all duration-200 w-full sm:w-auto
                           text-[14px] sm:text-[15px] px-6 sm:px-7 py-[12px] sm:py-[14px] whitespace-nowrap lg:text-[13px] xl:text-[15px]"
                style={{
                  border: "1.5px solid #d1d5db",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <Image
                  src="/assets/Microsoft_logo_img.png"
                  alt="Microsoft"
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain shrink-0"
                />
                Sign in with Microsoft
              </Link>
            </div>
            </FadeIn>

            {/* Trust line */}
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-[12px] sm:text-[13px] text-gray-400">
                <span className="flex items-center gap-1.5">🔒 No credit card required</span>
                <span className="hidden sm:inline">·</span>
                <span className="flex items-center gap-1.5">Free forever plan available</span>
              </div>
            </FadeIn>
          </div>

          {/* ── Right: App Screenshot ── */}
          <FadeIn delay={0.2} direction="left" className="flex-1 flex justify-center lg:justify-end w-full mb-8 lg:mb-0">
            <div className="relative w-full max-w-[500px] sm:max-w-[600px] lg:max-w-[620px] xl:max-w-[700px]">

              {/* Browser frame */}
              <div
                className="rounded-xl sm:rounded-2xl overflow-hidden bg-white"
                style={{
                  boxShadow:
                    "0 12px 48px rgba(37,99,235,0.12), 0 2px 10px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(203,213,225,0.7)",
                }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-[#f1f3f5] border-b border-gray-200">
                  <span className="w-2 h-2 sm:w-[11px] sm:h-[11px] rounded-full bg-[#ff5f57] shrink-0" />
                  <span className="w-2 h-2 sm:w-[11px] sm:h-[11px] rounded-full bg-[#febc2e] shrink-0" />
                  <span className="w-2 h-2 sm:w-[11px] sm:h-[11px] rounded-full bg-[#28c840] shrink-0" />
                  <div className="flex-1 mx-2 sm:mx-3 bg-white/80 border border-gray-200 rounded-md px-2 py-[3px] sm:py-[5px] text-[10px] sm:text-[11px] text-gray-400 text-center select-none truncate">
                    stage.officesyncpro.com
                  </div>
                </div>

                {/* Screenshot */}
                <Image
                  src="/assets/banner1.png"
                  alt="OfficeSyncPro Dashboard Preview"
                  width={700}
                  height={440}
                  priority
                  className="w-full h-auto object-cover object-top block"
                />
              </div>

              {/* Floating "Email → Project" badge */}
              <div
                className="absolute -bottom-4 right-4 sm:-bottom-5 sm:left-7 flex items-center gap-2 bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg border border-gray-100"
                style={{
                  boxShadow: "0 6px 24px rgba(0,0,0,0.10)",
                }}
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#2563eb] flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="white"
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-[13px] font-semibold text-gray-800 whitespace-nowrap">
                  Email → Project in 1 click
                </span>
              </div>

            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}