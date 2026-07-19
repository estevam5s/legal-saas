'use client';

import React from 'react';
import { FolderKanban, CalendarClock, Users, FileSignature, Bell, Search } from 'lucide-react';

const features = [
  {
    icon: FolderKanban,
    title: 'Gestão de processos',
    description: 'Cadastre, organize e acompanhe todos os processos em um único lugar com timeline completa.',
  },
  {
    icon: CalendarClock,
    title: 'Agenda e audiências',
    description: 'Controle de prazos processuais, audiências e compromissos com alertas automáticos.',
  },
  {
    icon: Users,
    title: 'Equipe e permissões',
    description: 'Gerencie usuários, defina permissões granulares e acompanhe a produtividade da equipe.',
  },
  {
    icon: FileSignature,
    title: 'Assinaturas digitais',
    description: 'Fluxos de assinatura eletrônica e digital com validade jurídica e auditoria completa.',
  },
  {
    icon: Bell,
    title: 'Alertas inteligentes',
    description: 'Receba notificações de prazos, vencimentos e movimentações processuais em tempo real.',
  },
  {
    icon: Search,
    title: 'Pesquisa poderosa',
    description: 'Encontre processos, clientes e documentos em segundos com busca inteligente.',
  },
];

export default function Features() {
  return (
    <section id="recursos" className="py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[640px] mx-auto">
          <span data-animate="fade-up" className="section-label">Recursos</span>
          <h2
            data-animate="fade-up"
            data-delay="100"
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#0c0a09] mt-4 mb-4"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Tudo que seu escritório precisa
          </h2>
          <p data-animate="fade-up" data-delay="200" className="text-[#4e4e4e] text-[16px] leading-[1.6]">
            Uma plataforma completa com todas as ferramentas essenciais para a gestão jurídica moderna.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              data-animate="scale-in"
              data-delay={i * 80}
              className="card-base p-6 flex flex-col gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#f0efed] flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-[#292524]" />
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-[#0c0a09] mb-1.5">{feature.title}</h3>
                <p className="text-[14px] text-[#4e4e4e] leading-[1.6]">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
