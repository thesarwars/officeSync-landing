

const PROBLEMS = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    text: "Follow-ups get forgotten inside long email threads",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    text: "Tasks live in separate tools while discussions stay in email",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    text: "Meetings happen but decisions never turn into action",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: "Teams constantly ask, 'What's the status of this?'",
  },
];

const MOCK_EMAILS = [
  {
    id: 1,
    sender: "Mariia from Mailtrap",
    subject: "Re: Q2 Campaign — who's handling this?",
    preview: "We've been waiting on this for a week now..",
    avatar: "M",
    avatarBg: "bg-[#3b82f6]",
    statusColor: "bg-[#3b82f6]",
  },
  {
    id: 2,
    sender: "Microsoft Azure",
    subject: "Start testing Azure databases today",
    preview: "Build high-performance AI apps with Azure..",
    avatar: "M",
    avatarBg: "bg-[#8b5cf6]",
    statusColor: "bg-[#8b5cf6]",
  },
  {
    id: 3,
    sender: "Jake — Project Lead",
    subject: "Status update?? — Urgent",
    preview: "Can someone tell me where we are on this..",
    avatar: "J",
    avatarBg: "bg-[#f59e0b]",
    statusColor: "bg-[#f59e0b]",
  },
  {
    id: 4,
    sender: "Sarah R.",
    subject: "Re: Re: Re: Re: Design Review",
    preview: "Ok so I think we agreed that Tom would ..",
    avatar: "S",
    avatarBg: "bg-[#ef4444]",
    statusColor: "bg-[#ef4444]",
  },
];

import FadeIn from "@/components/shared/FadeIn";

export default function ProblemSection() {
  return (
    <section id="problem" className="relative w-full bg-[#030712] py-24 lg:py-32 overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-1/4 w-[60%] h-[60%] bg-[#2563eb]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[60%] h-[60%] bg-[#3b82f6]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column: Copy */}
          <div className="flex-1 text-center lg:text-left">
            <FadeIn delay={0}>
              <div className="inline-flex items-center rounded-full px-4 py-1.5 mb-8 bg-[#2563eb]/10 border border-[#2563eb]/20">
                <span className="text-[13px] font-bold text-[#3b82f6] tracking-wider uppercase">
                  The Problem
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="leading-[1.1] 
                           text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px]  font-black text-white  mb-8">
                Work shouldn&apos;t disappear <br className="hidden sm:block" />
                inside your inbox.
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-[16px] sm:text-[18px] text-gray-400 leading-relaxed mb-10 max-w-[600px] mx-auto lg:mx-0">
                Every team knows the feeling. An important email arrives, someone
                replies, a task is mentioned somewhere in the thread — and then
                more emails arrive, meetings happen, and suddenly no one remembers
                who was supposed to do what.
              </p>
            </FadeIn>

            <div className="space-y-4">
              {PROBLEMS.map((problem, idx) => (
                <FadeIn key={idx} delay={0.3 + idx * 0.08}>
                  <div className="flex items-center gap-4 py-1">
                    <div className="w-10 h-10 rounded-lg bg-[#1f2937] flex items-center justify-center text-gray-400 border border-gray-800/50">
                      {problem.icon}
                    </div>
                    <span className="text-[16px] text-gray-300 font-medium text-left">
                      {problem.text}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right Column: Inbox Mockup */}
          <FadeIn delay={0.2} direction="left" className="flex-1 w-full max-w-[600px]">
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-linear-to-r from-[#2563eb]/30 to-[#3b82f6]/30 blur-2xl opacity-20 group-hover:opacity-40 transition duration-500" />
              
              {/* Main Card */}
              <div className="relative bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 sm:p-8 shadow-2xl overflow-hidden">
                
                {/* Inbox Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-[20px] font-black text-white tracking-tight">Inbox</span>
                  </div>
                  <div className="bg-[#ef4444] px-2.5 py-0.5 rounded-full">
                    <span className="text-[11px] font-bold text-white">99+</span>
                  </div>
                </div>

                {/* Email List */}
                <div className="space-y-1">
                  {MOCK_EMAILS.map((email) => (
                    <div key={email.id} className="relative group/item p-4 rounded-2xl transition-all duration-300 hover:bg-white/5">
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className={`relative w-10 h-10 rounded-full ${email.avatarBg} flex items-center justify-center shrink-0`}>
                          <span className="text-white font-black text-[14px]">{email.avatar}</span>
                          {/* Status Dot */}
                          <div className={`absolute -right-0.5 -top-0.5 w-3 h-3 rounded-full border-2 border-[#1e293b] ${email.statusColor}`} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-[14px] font-bold text-white truncate">{email.sender}</span>
                          </div>
                          <h4 className="text-[13.5px] font-semibold text-gray-300 mb-1 truncate">
                            {email.subject}
                          </h4>
                          <p className="text-[12px] text-gray-500 truncate">
                            {email.preview}
                          </p>
                        </div>
                      </div>
                      
                      {/* Hover border effect */}
                      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
                    </div>
                  ))}
                </div>

                {/* Footer Message */}
                <div className="mt-6 pt-6  text-center px-4">
                  <p className="text-[12px] text-gray-500 font-medium">
                    OfficeSyncPro turns this chaos into clear, trackable work.
                  </p>
                </div>

              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
