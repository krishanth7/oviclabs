'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import ContactForm from './ContactForm';
import { DIRECT_EMAIL, REFERENCE_FAQS } from './contactConfig';

export default function ContactPageClient() {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(REFERENCE_FAQS[0]?.id ?? null);

  return (
    <div
      style={{ colorScheme: 'light' }}
      className="w-full -mt-24 pt-24 -mb-40 pb-40 sm:pb-48 bg-[#F4F3EF] text-[#16171A]"
    >
      <div className="mx-auto max-w-[680px] px-6 pt-16 sm:pt-24">
        {/* SECTION 1 — UNDERSTATED EDITORIAL HEADER */}
        <section aria-labelledby="contact-hero-heading">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              id="contact-hero-heading"
              className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#16171A]"
            >
              Let&apos;s build the future.
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#5E5E5B]">
              Have questions about our robotics platforms, enterprise partnerships, or media
              inquiries? Our team is here to help you navigate the future of autonomy.
            </p>
          </motion.div>
        </section>

        {/* SECTION 2 — DIRECT EMAIL STRIP */}
        <section
          aria-labelledby="direct-email-heading"
          className="mt-10 border-y border-[#DCDAD3] py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <div>
            <h2 id="direct-email-heading" className="text-sm font-medium text-[#16171A]">
              {DIRECT_EMAIL.title}
            </h2>
            <p className="text-xs text-[#5E5E5B] mt-0.5">{DIRECT_EMAIL.description}</p>
          </div>
          <a
            href={DIRECT_EMAIL.href}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-sm font-medium text-[#16171A] hover:underline underline-offset-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/40 rounded"
          >
            <span>{DIRECT_EMAIL.address}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5E5E5B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </section>

        {/* SECTION 3 — UNDERLINED CONTACT FORM */}
        <section
          id="contact-form"
          aria-labelledby="contact-form-heading"
          className="mt-14 sm:mt-16 scroll-mt-28"
        >
          <ContactForm />
        </section>

        {/* SECTION 4 — HAIRLINE-DIVIDED 7-ITEM FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="mt-20 sm:mt-24 pt-16 border-t border-[#DCDAD3] scroll-mt-28"
        >
          <div>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#16171A]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5E5E5B]">
              Find quick answers to common questions about our robotics platforms and services.
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#DCDAD3] border-y border-[#DCDAD3]">
            {REFERENCE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `${faq.id}-panel`;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/30 rounded"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-[#16171A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5E5E5B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#16171A]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={
                          prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                        }
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-8 text-sm leading-relaxed text-[#5E5E5B]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
