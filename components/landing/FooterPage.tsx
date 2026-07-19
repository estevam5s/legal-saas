'use client';

import React, { useEffect } from 'react';
import anime from 'animejs';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';

export interface FooterPageSection {
  heading: string;
  body?: string;
  items?: { title: string; description?: string; icon?: React.ElementType }[];
  grid?: { title: string; description: string; icon: React.ElementType; href?: string }[];
}

export interface FooterPageProps {
  badge: string;
  title: string;
  lead: string;
  sections: FooterPageSection[];
  cta?: { title: string; description: string; button: string; href: string };
  related?: { label: string; href: string }[];
}

export default function FooterPage({ badge, title, lead, sections, cta, related }: FooterPageProps) {
  useEffect(() => {
    anime({
      targets: '[data-fp]',
      opacity: [0, 1],
      translateY: [28, 0],
      duration: 700,
      delay: anime.stagger(90, { start: 100 }),
      easing: 'easeOutCubic',
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <Navbar />

      {/* Hero header */}
      <section className="pt-36 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-[-120px] w-[420px] h-[420px] rounded-full bg-stone-200/40 blur-[100px] pointer-events-none" />
        <div className="absolute top-[-80px] right-[-120px] w-[360px] h-[360px] rounded-full bg-emerald-100/40 blur-[100px] pointer-events-none" />
        <div className="max-w-[820px] mx-auto relative z-10">
          <span data-fp className="section-label">{badge}</span>
          <h1
            data-fp
            className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] text-[#0c0a09] mt-5 mb-6"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            {title}
          </h1>
          <p data-fp className="text-[#4e4e4e] text-[18px] leading-[1.7] max-w-[640px]">
            {lead}
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="pb-20 px-6">
        <div className="max-w-[820px] mx-auto flex flex-col gap-20">
          {sections.map((section, i) => (
            <div key={i} data-fp className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-semibold text-[#a8a29e]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="h-px flex-1 bg-[#e7e5e4]" />
              </div>
              <h2
                className="text-[clamp(1.5rem,3vw,2rem)] leading-[1.15] tracking-[-0.01em] text-[#0c0a09]"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
              >
                {section.heading}
              </h2>
              {section.body && (
                <p className="text-[#4e4e4e] text-[16px] leading-[1.75] max-w-[680px]">
                  {section.body}
                </p>
              )}
              {section.items && (
                <div className="flex flex-col gap-4">
                  {section.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#e7e5e4] hover:border-[#d6d3d1] transition-colors">
                      {item.icon && (
                        <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center shrink-0">
                          <item.icon className="w-5 h-5 text-[#292524]" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="text-[15px] font-semibold text-[#0c0a09] mb-1">{item.title}</div>
                        {item.description && (
                          <p className="text-[14px] text-[#777169] leading-[1.6]">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {section.grid && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {section.grid.map((card, j) => {
                    const inner = (
                      <>
                        <div className="w-10 h-10 rounded-xl bg-[#0c0a09] flex items-center justify-center">
                          <card.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-[16px] font-semibold text-[#0c0a09]">{card.title}</div>
                        <p className="text-[14px] text-[#777169] leading-[1.6]">{card.description}</p>
                        {card.href && (
                          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#292524] mt-1 group-hover:gap-2 transition-all">
                            Saiba mais <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </>
                    );
                    return card.href ? (
                      <Link
                        key={j}
                        href={card.href}
                        className="group p-6 rounded-2xl bg-white border border-[#e7e5e4] hover:border-[#292524] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col gap-3"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div
                        key={j}
                        className="group p-6 rounded-2xl bg-white border border-[#e7e5e4] hover:border-[#292524] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col gap-3"
                      >
                        {inner}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      {cta && (
        <section className="px-6 pb-24">
          <div data-fp className="max-w-[820px] mx-auto rounded-3xl bg-[#0c0a09] text-white p-10 md:p-14 flex flex-col items-center text-center gap-5">
            <h3
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] tracking-[-0.01em]"
              style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
            >
              {cta.title}
            </h3>
            <p className="text-[#a8a29e] text-[16px] leading-[1.7] max-w-[480px]">{cta.description}</p>
            <Link
              href={cta.href}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white text-[#0c0a09] text-[15px] font-semibold hover:gap-2.5 transition-all"
            >
              {cta.button}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Related */}
      {related && related.length > 0 && (
        <section className="px-6 pb-20">
          <div data-fp className="max-w-[820px] mx-auto">
            <div className="text-[12px] font-semibold uppercase tracking-[0.96px] text-[#a8a29e] mb-4">
              Páginas relacionadas
            </div>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e7e5e4] text-[14px] font-medium text-[#292524] hover:border-[#0c0a09] transition-colors"
                >
                  {r.label}
                  <ChevronRight className="w-3.5 h-3.5 text-[#a8a29e]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
