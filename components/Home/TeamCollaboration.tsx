const COLLAB_FEATURES = [
  "Comment and collaborate directly on tasks",
  "Mention teammates with @mention",
  "Share updates inside projects — not email",
  "Full conversation history tied to every task",
];

const CHAT_MESSAGES = [
  {
    initials: "JM",
    name: "Jamie M.",
    bg: "bg-[#2563eb]",
    message: "Just converted that client email into a task — assigned to @Sarah with Friday deadline ✓",
  },
  {
    initials: "SR",
    name: "Sarah R.",
    bg: "bg-[#059669]",
    message: "Got it! I can see all the original email context inside the task. Super helpful✨",
  },
  {
    initials: "AK",
    name: "Alex K.",
    bg: "bg-[#2563eb]",
    message: "Timeline updated — linked it to the Gantt view. Everyone should be able to see progress now.",
    active: true,
  },
  {
    initials: "TL",
    name: "Tom L.",
    bg: "bg-[#d97706]",
    message: "@Jamie can you add the attachments from the meeting? Want everything in one place.",
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function TeamCollaboration() {
  return (
    <section id="collaboration" className="relative w-full bg-[#020617] py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#2dd4bf]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column: Copy */}
          <div className="flex-1 w-full max-w-[580px]">
            <FadeIn delay={0}>
              <div className="inline-flex items-center rounded-full px-4 py-1.5 mb-8 bg-[#134e4a]/30 border border-[#2dd4bf]/20">
                <span className="text-[13px] font-bold text-[#2dd4bf] tracking-wider uppercase">
                  Team Collaboration
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-white leading-[1.15] mb-8">
                Conversations stay <br className="hidden sm:block" />
                connected to the work.
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-[16px] sm:text-[18px] text-gray-400 leading-relaxed mb-10">
                Chat with teammates, mention colleagues, and share updates directly
                inside projects and tasks. Instead of searching across emails, chats, and
                documents, everything stays organized where it belongs.
              </p>
            </FadeIn>

            <ul className="space-y-5 mb-10">
              {COLLAB_FEATURES.map((feature, idx) => (
                <FadeIn key={idx} delay={0.3 + idx * 0.08}>
                  <li className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#134e4a]/40 flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#2dd4bf]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[15.5px] sm:text-[16.5px] text-gray-300 font-medium tracking-tight">
                      {feature}
                    </span>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>

          {/* Right Column: Chat Mockup */}
          <FadeIn delay={0.2} direction="left" className="flex-1 w-full max-w-[640px]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-[#2dd4bf]/20 to-[#2563eb]/20 blur-2xl opacity-20 group-hover:opacity-40 transition duration-500" />
              
              <div className="relative bg-[#0f172a]/40 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] animate-pulse" />
                  <span className="text-[15px] font-black text-white tracking-tight">
                    Project Chat — Q2 Campaign Launch
                  </span>
                </div>

                <div className="space-y-4">
                  {CHAT_MESSAGES.map((msg, idx) => (
                    <div key={idx} className={`relative flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 ${
                      msg.active ? "bg-[#2563eb]/10 border border-[#2563eb]/20 shadow-lg" : "hover:bg-white/5"
                    }`}>
                      <div className={`w-10 h-10 rounded-full ${msg.bg} flex items-center justify-center shrink-0 shadow-lg`}>
                        <span className="text-[13px] font-black text-white">{msg.initials}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[13px] font-bold text-gray-400 mb-1 block">{msg.name}</span>
                        <p className={`text-[14px] leading-relaxed ${msg.active ? "text-white" : "text-gray-300"}`}>
                          {msg.message}
                        </p>
                      </div>
                      {msg.active && (
                        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#2563eb] flex items-center justify-center">
                          <span className="text-[10px] font-black text-white">AK</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
