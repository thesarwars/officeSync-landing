const STEPS = [
  {
    number: "1",
    title: "Connect Outlook",
    description:
      "Sign in securely with your Microsoft account and sync your emails and calendar instantly. No manual setup required.",
  },
  {
    number: "2",
    title: "Turn Emails Into Projects & Tasks",
    description:
      "Convert email threads into projects, or transform any message into an actionable task with deadlines and assigned owners — in one click.",
  },
  {
    number: "3",
    title: "Track Progress with Your Team",
    description:
      "Manage timelines, collaborate on tasks, and keep everyone aligned without leaving the workspace. No more status meetings.",
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative w-full py-24 lg:py-32 overflow-hidden bg-[#f8fbff]"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-50/50 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        
        {/* Section Header */}
        <div className="text-center max-w-[1000px] mx-auto mb-16 lg:mb-24">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-4 block">
              How It Works
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] tracking-tight">
              From email conversation to completed <br className="hidden lg:block" />
              work in three simple steps.
            </h2>
          </FadeIn>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {STEPS.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 0.15} className="h-full">
              <div className="group relative h-full bg-white border border-gray-100 rounded-[24px] p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_22px_48px_-8px_rgba(37,99,235,0.12)] hover:-translate-y-2">
                {/* Step Number Icon */}
                <div className="w-14 h-14 bg-[#2563eb] rounded-[18px] flex items-center justify-center mb-8 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl font-black">{step.number}</span>
                </div>

                {/* Content */}
                <h3 className="text-[20px] lg:text-[22px] font-black text-gray-900 mb-4 leading-tight group-hover:text-[#2563eb] transition-colors duration-200">
                  {step.number}. {step.title}
                </h3>
                <p className="text-[15px] lg:text-[16px] text-gray-500 leading-relaxed font-medium">
                  {step.description}
                </p>

                {/* Decorative corner accent (subtle) */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-blue-50/30 to-transparent rounded-tr-[24px] pointer-events-none" />
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
