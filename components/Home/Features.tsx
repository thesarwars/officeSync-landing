import Image from "next/image";
import FadeIn from "@/components/shared/FadeIn";

const FEATURE_DATA = [
  {
    id: "project",
    badge: "Email → Project",
    badgeIcon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    title: "Turn entire email threads into structured projects",
    description: "Stop losing important requests in your inbox. Convert any email thread into a full project — complete with discussions, tasks, and deliverables living together in one organized place.",
    image: "/assets/feature-email-to-project.png",
    checklist: [
      "One-click email to project conversion",
      "Create new project or link to existing one",
      "Full email context preserved inside the project",
      "Team members see everything in real time",
    ],
    reverse: false,
  },
  {
    id: "task",
    badge: "Email → Task",
    badgeIcon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Convert any message into an actionable task instantly",
    description: "Don't let follow-ups disappear into email threads. Transform any email into a tracked task with an assignee, deadline, priority, and project link — without copying a single word.",
    image: "/assets/feature-email-to-task.png",
    checklist: [
      "Assign tasks directly from your inbox",
      "Set deadlines, priorities, and owners",
      "Link tasks to existing projects seamlessly",
      "Track progress without switching tools",
    ],
    reverse: true,
  },
  {
    id: "calendar",
    badge: "Calendar Integration",
    badgeIcon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Meetings stay connected to the work they belong to",
    description: "OfficeSyncPro syncs directly with your Outlook Calendar, so every meeting, deadline, and project milestone stays connected. View and manage calendar events right inside the app — no context switching needed.",
    image: "/assets/feature-calendar.png",
    checklist: [
      "Two-way Outlook Calendar sync",
      "View tasks and meetings in Month / Week / Day / Agenda",
      "Calendar project tasks appear inside Outlook automatically",
      "Full context around every discussion and decision",
    ],
    reverse: false,
  },
];

export default function Features() {
  return (
    <section id="features" className="w-full pb-24 lg:pb-32 bg-white overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 pt-24 lg:pt-32 mb-20 lg:mb-28">
        <div className="text-center max-w-[800px] mx-auto">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              Core Features
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.1] mb-8">
              One workspace for everything <br className="hidden lg:block" />
              your team commits to.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[600px] mx-auto">
              OfficeSyncPro brings your conversations, projects, and execution together
              so nothing falls through the cracks.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Feature Rows */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        <div className="space-y-24 lg:space-y-40">
          {FEATURE_DATA.map((feature) => (
            <div
              key={feature.id}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-20 lg:items-stretch ${
                feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              
              {/* Copy Side */}
              <FadeIn
                delay={0}
                direction={feature.reverse ? "right" : "left"}
                className="flex-1 w-full max-w-[540px] flex flex-col justify-center"
              >
                {/* Badge */}
                <div className="inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5 mb-7 bg-[#e2faf3] text-[#0d9488] border border-[#a7f3df]">
                  {feature.badgeIcon}
                  <span className="text-[13px] font-bold tracking-wide">
                    {feature.badge}
                  </span>
                </div>

                {/* Heading */}
                <h3 className="text-[28px] sm:text-[36px] lg:text-[40px] font-black text-gray-900 leading-[1.15] mb-6">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[15.5px] lg:text-[16.5px] text-gray-500 leading-relaxed mb-10">
                  {feature.description}
                </p>

                {/* Checklist */}
                <ul className="space-y-4">
                  {feature.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0 shadow-sm shadow-blue-100">
                        <svg className="w-3.5 h-3.5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-[15px] sm:text-[16px] text-gray-700 font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </FadeIn>

              {/* Image Side */}
              <FadeIn
                delay={0.15}
                direction={feature.reverse ? "left" : "right"}
                className="flex-1 w-full lg:max-w-[700px] flex items-center"
              >
                <div className="relative group w-full h-full lg:min-h-[440px]">
                  <div className="absolute -inset-6 bg-emerald-50/40 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-1000 -z-10" />
                  <div className="relative w-full h-full bg-white rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 sm:group-hover:translate-y-[-8px] transition translate-y-0 duration-500">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover object-top-left block transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-linear-to-tr from-blue-500/5 to-transparent pointer-events-none" />
                  </div>
                </div>
              </FadeIn>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
