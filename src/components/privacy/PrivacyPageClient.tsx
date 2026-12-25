'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { PRIVACY_METADATA, PRIVACY_SECTIONS } from './privacyData';

export default function PrivacyPageClient() {
  const [activeId, setActiveId] = useState<string>(PRIVACY_SECTIONS[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const sections = PRIVACY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    let frameId = 0;
    const updateActiveSection = () => {
      frameId = 0;
      const offset = 148;
      let currentId = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          currentId = section.id;
        } else {
          break;
        }
      }
      setActiveId(currentId);
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileTocOpen) {
        setMobileTocOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileTocOpen]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    setMobileTocOpen(false);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <div
      style={{ colorScheme: 'light' }}
      className="w-full -mt-24 pt-24 -mb-40 pb-40 sm:pb-48 bg-[#FFFFFF] text-[#111111] print:mt-0 print:pt-0 print:mb-0 print:pb-0"
    >
      {/* DOCUMENT TITLE & EFFECTIVE METADATA */}
      <section aria-labelledby="privacy-title" className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 sm:pt-20 sm:pb-14 lg:px-8">
          <div className="max-w-3xl">
            <h1
              id="privacy-title"
              className="text-3xl font-medium tracking-[-0.03em] text-[#111111] sm:text-5xl leading-[1.08]"
            >
              {PRIVACY_METADATA.title}
            </h1>

            <dl className="mt-8 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-12 text-xs text-[#4A4A4A]">
              <div className="flex items-baseline gap-2">
                <dt className="font-medium text-[#111111]">Effective Date:</dt>
                <dd className="font-mono">{PRIVACY_METADATA.effectiveDate}</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="font-medium text-[#111111]">Last Updated:</dt>
                <dd className="font-mono">{PRIVACY_METADATA.lastUpdated}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* BODY: STICKY DESKTOP TOC + COLLAPSIBLE MOBILE TOC + ARTICLE */}
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
        {/* Mobile & Tablet Collapsible Table of Contents */}
        <div className="lg:hidden mb-10 print:hidden">
          <div className="border-y border-[#E5E5E5]">
            <button
              type="button"
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-privacy-toc"
              onClick={() => setMobileTocOpen((open) => !open)}
              className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30"
            >
              <span>Table of Contents</span>
              <ChevronDown
                className={`h-4 w-4 text-[#4A4A4A] transition-transform duration-150 ${
                  mobileTocOpen ? 'rotate-180 text-[#111111]' : ''
                }`}
              />
            </button>

            {mobileTocOpen && (
              <nav
                id="mobile-privacy-toc"
                aria-label="Mobile table of contents"
                className="border-t border-[#E5E5E5] py-3 max-h-80 overflow-y-auto"
              >
                <ol className="flex flex-col gap-1">
                  {PRIVACY_SECTIONS.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(section.id);
                          }}
                          className={`flex items-baseline gap-2.5 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30 ${
                            isActive
                              ? 'font-semibold text-[#111111]'
                              : 'text-[#555555] hover:text-[#111111]'
                          }`}
                        >
                          <span className="font-mono text-[11px] shrink-0 w-6">
                            {section.number}.
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 print:hidden">
            <nav aria-label="Table of contents">
              <ol className="border-l border-[#E5E5E5] flex flex-col gap-1">
                {PRIVACY_SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(section.id);
                        }}
                        aria-current={isActive ? 'location' : undefined}
                        className={`-ml-px flex items-baseline gap-2.5 border-l-2 pl-4 py-1.5 text-[13px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30 ${
                          isActive
                            ? 'border-[#111111] font-medium text-[#111111]'
                            : 'border-transparent text-[#666666] hover:text-[#111111] hover:border-[#CCCCCC]'
                        }`}
                      >
                        <span className="font-mono text-[11px] text-[#666666] shrink-0 w-6">
                          {section.number}.
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
              <button
                type="button"
                onClick={() => window.print()}
                className="text-xs font-medium text-[#555555] hover:text-[#111111] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30"
              >
                Print Privacy Policy
              </button>
            </div>
          </aside>

          {/* Legal Document Body */}
          <article
            aria-label="OVIC Labs Privacy Policy"
            className="lg:col-span-8 max-w-3xl divide-y divide-[#E5E5E5]"
          >
            {PRIVACY_SECTIONS.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className={`scroll-mt-28 break-inside-avoid-page ${
                  index === 0 ? 'pb-10 sm:pb-12' : 'py-10 sm:py-12'
                }`}
              >
                <h2
                  id={`${section.id}-heading`}
                  className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#111111]"
                >
                  <span className="font-mono text-base sm:text-lg text-[#666666] mr-2.5">
                    {section.number}.
                  </span>
                  {section.title}
                </h2>

                <div className="mt-5 flex flex-col gap-4 text-[15px] leading-[1.75] text-[#2E2E2E]">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 flex flex-col gap-3.5 pl-5 list-disc marker:text-[#666666] text-[15px] leading-[1.72] text-[#2E2E2E]">
                    {section.bullets.map((bullet, bIndex) => (
                      <li key={bIndex}>
                        <strong className="font-medium text-[#111111]">{bullet.label}: </strong>
                        {bullet.text}
                      </li>
                    ))}
                  </ul>
                )}

                {section.id === 'contact-information' && (
                  <p className="mt-4 text-[15px] leading-[1.75] text-[#2E2E2E] print:hidden">
                    General inquiries may also be submitted via the{' '}
                    <Link
                      href="/contact"
                      className="font-medium text-[#111111] underline underline-offset-4 hover:text-[#4A4A4A]"
                    >
                      OVIC Labs Contact page
                    </Link>
                    , and website usage terms are set out in the{' '}
                    <Link
                      href="/terms"
                      className="font-medium text-[#111111] underline underline-offset-4 hover:text-[#4A4A4A]"
                    >
                      Terms of Service
                    </Link>
                    .
                  </p>
                )}

                {section.legalReviewNote && (
                  <p className="mt-5 text-xs leading-relaxed text-[#555555] font-mono">
                    [Legal Review Required: {section.legalReviewNote}]
                  </p>
                )}
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  );
}
