'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="comecar" className="py-24 bg-[#0c0a09] text-white relative overflow-hidden">
      {/* Atmospheric blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb animate-orb-drift"
          style={{
            width: '500px',
            height: '500px',
            background: '#1c1917',
            top: '-150px',
            left: '-100px',
            opacity: 0.8,
          }}
        />
        <div
          className="orb animate-orb-drift"
          style={{
            width: '400px',
            height: '400px',
            background: '#292524',
            bottom: '-100px',
            right: '-80px',
            opacity: 0.6,
            animationDelay: '4s',
          }}
        />
      </div>

      <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
        <h2
          data-animate="fade-up"
          className="text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-[-0.02em] text-white mb-5"
          style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
        >
          Transforme seu escritório hoje
        </h2>
        <p data-animate="fade-up" data-delay="100" className="text-[#a8a29e] text-[17px] leading-[1.6] mb-8 max-w-[560px] mx-auto">
          Junte-se a mais de 2.500 escritórios que já modernizaram sua gestão jurídica com a Lexia.
        </p>
        <div data-animate="fade-up" data-delay="200" className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a href="#comecar" className="btn-primary text-[15px] px-7 py-3 bg-white text-[#0c0a09] hover:bg-[#f0efed]">
            Começar grátis agora
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#demo" className="btn-outline text-[15px] px-7 py-3 text-white border-[#292524] hover:bg-[#1c1917]">
            Agendar demonstração
          </a>
        </div>
        <div data-animate="fade-up" data-delay="300" className="flex items-center justify-center gap-6 text-[13px] text-[#a8a29e]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
            14 dias grátis
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
            Sem cartão de crédito
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
            Cancele quando quiser
          </div>
        </div>
      </div>
    </section>
  );
}
