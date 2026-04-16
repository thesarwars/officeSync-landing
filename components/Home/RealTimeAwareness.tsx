const NOTIFICATIONS = [
  {
    type: "Task assigned to you",
    content: "Jamie M. assigned you 'Review Q2 campaign copy' · Project: Marketing",
    time: "Just now",
    icon: (
      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    bgColor: "bg-blue-50",
  },
  {
    type: "Project update",
    content: "Website Launch moved to 72% complete · 3 tasks remaining",
    time: "2m ago",
    icon: (
      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    bgColor: "bg-cyan-50",
  },
  {
    type: "Meeting event linked",
    content: "Q3 Planning standup connected to Project: Strategy 2026",
    time: "15m ago",
    icon: (
      <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    bgColor: "bg-rose-50",
  },
  {
    type: "Mention and reply",
    content: "@Alex K. replied to your comment in 'Client Proposal Draft'",
    time: "1hr ago",
    icon: (
      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    bgColor: "bg-purple-50",
  },
];

export default function RealTimeAwareness() {
  return (
    <section id="awareness" className="w-full py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side: Content */}
          <div className="flex-1 w-full max-w-[580px]">
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              Real-Time Awareness
            </span>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] mb-8">
              Stay on top of work without <br className="hidden lg:block" />
              checking five different tools.
            </h2>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[520px]">
              OfficeSyncPro keeps your team informed the moment anything changes. 
              Your team sees what matters the moment it happens.
            </p>
          </div>

          {/* Right Side: Notification Stack */}
          <div className="flex-1 w-full max-w-[620px]">
            <div className="space-y-4">
              {NOTIFICATIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white rounded-2xl p-5 border border-gray-100/50 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Subtle hover background highlight */}
                  <div className="absolute inset-0 bg-linear-to-r from-gray-50/0 to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10 flex items-center gap-5">
                    {/* Icon Container */}
                    <div className={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center shrink-0`}>
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <h4 className="text-[14px] font-bold text-gray-900 truncate">
                          {item.type}
                        </h4>
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[14px] text-gray-500 font-medium leading-relaxed truncate group-hover:text-gray-600 transition-colors">
                        {item.content}
                      </p>
                    </div>

                    {/* Indicators */}
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative background shadow for the stack */}
            <div className="mt-8 flex justify-center">
              <div className="h-px w-4/5 bg-linear-to-r from-transparent via-gray-100 to-transparent" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
