'use client';

import React from 'react';
import { Zap, Lock, RefreshCw, BarChart3, Globe, Headphones } from 'lucide-react';

const differentials = [
  {
    icon: Zap,
    title: 'Performance excepcional',
    description: 'Interface rápida e fluida que não trava, mesmo com milhares de processos.',
  },
  {
    icon: Lock,
    title: 'Segurança de nível bancário',
    description: 'Criptografia ponta a ponta, backups automáticos e conformidade LGPD.',
  },
  {
    icon: RefreshCw,
    title: 'Sincronização em tempo real',
    description: 'Dados sempre atualizados em todos os dispositivos, sem esforço manual.',
  },
  {
    icon: BarChart3,
    title: 'Relatórios inteligentes',
    description: 'Dashboards e relatórios que transformam dados em decisões.',
  },
  {
    icon: Globe,
    title: '100% na nuvem',
    description: 'Acesse de qualquer lugar, a qualquer hora, de qualquer dispositivo.',
  },
  {
    icon: Headphones,
    title: 'Suporte humano 24/7',
    description: 'Atendimento dedicado com especialistas jurídicos sempre disponíveis.',
  },
];

export default function Differentials() {
  return (
    <section id="sobre" className="py-24 bg-[#0c0a09] text-white">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[640px] mx-auto">
          <span data-animate="fade-up" className="section-label text-[#a8a29e]">Diferenciais</span>
          <h2
            data-animate="fade-up"
            data-delay="100"
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Por que escolher a Lexia
          </h2>
          <p data-animate="fade-up" data-delay="200" className="text-[#a8a29e] text-[16px] leading-[1.6]">
            Construímos a plataforma que gostaríamos de usar. Cada detalhe foi pensado para você.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1c1917] rounded-2xl overflow-hidden border border-[#1c1917]">
          {differentials.map((item, i) => (
            <div
              key={item.title}
              data-animate="fade-up"
              data-delay={i * 80}
              className="bg-[#0c0a09] p-8 flex flex-col gap-4 hover:bg-[#1c1917] transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-[#1c1917] border border-[#292524] flex items-center justify-center">
                <item.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-[14px] text-[#a8a29e] leading-[1.6]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
