'use client';

import React from 'react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import Pricing from '@/components/landing/Pricing';
import { Check } from 'lucide-react';

export default function PrecosPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <Navbar />

      <section className="pt-32 pb-10 px-6">
        <div className="max-w-[820px] mx-auto text-center">
          <span className="section-label">Planos</span>
          <h1
            className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] text-[#0c0a09] mt-5 mb-5"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Planos para cada etapa do seu escritório
          </h1>
          <p className="text-[#4e4e4e] text-[18px] leading-[1.7] max-w-[640px] mx-auto">
            Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser.
          </p>
        </div>
      </section>

      <Pricing />

      {/* Trust badges */}
      <section className="px-6 pb-24">
        <div className="max-w-[1100px] mx-auto flex flex-wrap items-center justify-center gap-8 mt-8 pt-12 border-t border-[#e7e5e4]">
          {[
            '14 dias grátis',
            'Sem cartão de crédito',
            'Cancele quando quiser',
            'Suporte em português',
            'Conformidade LGPD',
          ].map((label) => (
            <div key={label} className="flex items-center gap-2 text-[14px] text-[#4e4e4e]">
              <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                <Check className="w-3 h-3 text-emerald-600" />
              </div>
              {label}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
