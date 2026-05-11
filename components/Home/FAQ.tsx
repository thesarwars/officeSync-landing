"use client";

import { useState } from "react";
import FadeIn from "@/components/shared/FadeIn";

const FAQ_ITEMS = [
  {
    question: "How does OfficeSyncPro work with Outlook?",
    answer: "OfficeSyncPro connects securely with your Outlook account and synchronizes your emails and calendar events. You can turn email threads into projects, convert messages into tasks, and track work across your team — all without leaving one unified workspace.",
  },
  {
    question: "Can I turn an email into a task?",
    answer: "Yes. Any email can be converted into a task with an assignee, deadline, priority, and project link. The original email context is preserved so nothing gets lost in translation.",
  },
  {
    question: "Is OfficeSyncPro suitable for remote teams?",
    answer: "OfficeSyncPro is designed specifically for startups and distributed teams that rely heavily on email communication and need a structured way to manage projects and tasks across timezones.",
  },
  {
    question: "Do I need to install anything?",
    answer: "No installation is required. Simply sign in with your Microsoft account and start organizing your work immediately. OfficeSyncPro runs entirely in the browser.",
  },
  {
    question: "What's included in the free plan?",
    answer: "The free plan gives you full access to core features including email-to-task conversion, project management, and Outlook sync for small teams. Upgrade when you need more projects, members, or advanced features.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14">
        
        {/* Section Header */}
        <div className="text-center max-w-[1000px] mx-auto mb-16 lg:mb-24">
          <FadeIn delay={0}>
            <span className="text-[13px] font-extrabold text-[#2563eb] tracking-[0.2em] uppercase mb-5 block">
              FAQ
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[42px] xl:text-[48px] font-black text-gray-900 leading-[1.15] mb-8">
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] sm:text-[18px] text-gray-500 leading-relaxed max-w-[650px] mx-auto">
              Everything you need to know about optimizing your team&apos;s productivity with OfficeSyncPro.
            </p>
          </FadeIn>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-[900px] mx-auto space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <FadeIn key={idx} delay={idx * 0.07}>
                <div
                  className={`group border rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? "border-blue-100 bg-blue-50/20 shadow-sm"
                      : "border-gray-100 bg-white hover:border-gray-200"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 sm:p-8 text-left transition-all duration-300"
                  >
                    <span className={`text-[17px] sm:text-[19px] font-bold transition-colors duration-300 ${
                      isOpen ? "text-[#2563eb]" : "text-gray-900"
                    }`}>
                      {item.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#2563eb] border-[#2563eb] text-white rotate-180"
                        : "bg-white border-gray-100 text-gray-400 group-hover:border-gray-300"
                    }`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}>
                    <div className="px-6 sm:px-8 pb-8 pt-0">
                      <p className="text-[15.5px] sm:text-[16.5px] text-gray-500 leading-relaxed max-w-[750px] font-medium">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}
