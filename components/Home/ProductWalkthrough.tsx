const WALKTHROUGH_STEPS = [
  {
    number: "01",
    title: "Bring structure to email chaos",
    description:
      "Instead of endless inbox threads, connect emails to projects and turn conversations into trackable progress. Every thread has a home.",
    accentGradient: "bg-linear-to-r from-[#2563eb] to-[#a7f3df]",
  },
  {
    number: "02",
    title: "Manage projects with complete visibility",
    description:
      "View project activity, updates, tasks, attachments, and meetings from a single workspace. Nothing is hidden, nothing is lost.",
    accentGradient: "bg-linear-to-r from-[#2563eb] to-[#a7f3df]",
  },
  {
    number: "03",
    title: "Break work into clear tasks",
    description:
      "Create tasks and subtasks, assign owners, set priorities, and keep responsibilities visible across your entire team.",
    accentGradient: "bg-linear-to-r from-[#2563eb] to-[#a7f3df]",
  },
  {
    number: "04",
    title: "Plan timelines with confidence",
    description:
      "Use Kanban boards or Gantt views to monitor progress and keep deadlines under control before they become blockers.",
    accentGradient: "bg-linear-to-r from-[#2563eb] to-[#a7f3df]",
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function ProductWalkthrough() {
  return (
    <section id="walkthrough" className="w-full py-24 lg:py-32 bg-[#f8fbff] overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 mb-16 lg:mb-24">
        <div className="text-center max-w-[1000px] mx-auto">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              Product Walkthrough
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] mb-8">
              See the entire story of your work <br className="hidden lg:block" />
              in one place.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[650px] mx-auto">
              From inbox chaos to completed projects — everything is connected, visible, and under control.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WALKTHROUGH_STEPS.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 0.12}>
              <div className="relative group bg-white rounded-[24px] p-10 lg:p-14 border border-gray-100/50 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden">
                {/* Top Accent Bar */}
                <div className={`absolute top-0 inset-x-0 h-1.5 ${step.accentGradient} opacity-70 group-hover:h-2 group-hover:opacity-100 transition-all duration-300`} />
                
                {/* Watermark Number */}
                <div className="text-[100px] lg:text-[120px] font-black text-gray-50/10 absolute top-[-20px] left-8 pointer-events-none group-hover:text-gray-100/20 transition-colors duration-500">
                  {step.number}
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  <span className="text-[20px] lg:text-[24px] font-black text-gray-300 mb-6 block">
                    {step.number}
                  </span>
                  <h3 className="text-[24px] lg:text-[26px] font-black text-gray-900 mb-6 group-hover:text-[#2563eb] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[15.5px] lg:text-[16.5px] text-gray-500 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-50/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

    </section>
  );
}
