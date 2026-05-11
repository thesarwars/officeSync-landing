const MODERN_FEATURES = [
  {
    title: "Clear project visibility",
    description: "Everyone knows what's happening and what comes next. No more 'what's the status?' conversations.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "Accountability without micromanagement",
    description: "Tasks and responsibilities stay transparent. Who owns what is never a question.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Less tool switching",
    description: "Email, tasks, projects, and meetings live in one place. Stop losing work across five different apps.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: "Conversations connected to work",
    description: "Discuss tasks and share updates attached directly to the projects they belong to.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    title: "Real-time awareness",
    description: "Notifications for task assignments, project updates, meeting events, and mentions — the moment they happen.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    title: "Better follow-through",
    description: "Commitments made in email finally become real work. Nothing gets forgotten in a thread ever again.",
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function ModernTeams() {
  return (
    <section id="modern-teams" className="w-full py-24 lg:py-32 bg-[#f8fbff] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        
        {/* Section Header */}
        <div className="text-center max-w-[1000px] mx-auto mb-16 lg:mb-24">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              Built for Modern Teams
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] mb-8">
              Built for startups and remote <br className="hidden lg:block" />
              teams that move fast.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[700px] mx-auto">
              Modern teams don&apos;t work in one office, one timezone, or one tool. 
              OfficeSyncPro keeps everyone aligned by connecting conversations with structure.
            </p>
          </FadeIn>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {MODERN_FEATURES.map((feature, idx) => (
            <FadeIn key={idx} delay={idx * 0.08}>
              <div className="group bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5">
                <div className="w-12 h-12 rounded-xl bg-[#2563eb] flex items-center justify-center mb-8 shadow-lg shadow-blue-200/50 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-[19px] lg:text-[21px] font-black text-gray-900 mb-4 group-hover:text-[#2563eb] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-[15px] lg:text-[16px] text-gray-500 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
