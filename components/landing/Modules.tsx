'use client';

import React, { useState } from 'react';
import { Scale, FileSignature, Landmark, FolderArchive, ShieldCheck, ArrowRight } from 'lucide-react';

const modules = [
  {
    id: 'escritorios',
    icon: Scale,
    title: 'Escritórios de Advocacia',
    tagline: 'Gestão jurídica completa',
    description: 'Gerencie clientes, processos, prazos, agenda, equipe, contratos, honorários e financeiro em um só lugar.',
    features: [
      'Gestão de clientes e processos',
      'Controle de prazos e audiências',
      'Agenda integrada',
      'Gestão de tarefas e equipe',
      'Contratos e procurações',
      'Honorários e financeiro',
      'Dashboard e relatórios',
      'Timeline do processo',
    ],
  },
  {
    id: 'assinaturas',
    icon: FileSignature,
    title: 'Assinaturas Digitais',
    tagline: 'Validade jurídica garantida',
    description: 'Assinatura eletrônica e digital com fluxos personalizados, convites por e-mail e auditoria completa.',
    features: [
      'Assinatura eletrônica e digital',
      'Fluxos de assinatura',
      'Convites por e-mail',
      'Auditoria e histórico',
      'Registro de IP e data/hora',
      'Versionamento',
      'Download do documento final',
      'Validação e certificado',
    ],
  },
  {
    id: 'licitacoes',
    icon: Landmark,
    title: 'Gestão de Licitações',
    tagline: 'Editais e propostas',
    description: 'Cadastro de editais, controle de órgãos públicos, documentação, certidões e cronograma com alertas.',
    features: [
      'Cadastro de editais',
      'Controle de órgãos públicos',
      'Documentação e certidões',
      'Cronograma e alertas',
      'Vencimentos controlados',
      'Participações e resultados',
      'Propostas e equipe responsável',
      'Dashboard e relatórios',
    ],
  },
  {
    id: 'documentos',
    icon: FolderArchive,
    title: 'Documentos Jurídicos',
    tagline: 'Organização inteligente',
    description: 'Plataforma completa com pastas, tags, OCR, versionamento, compartilhamento e criptografia.',
    features: [
      'Organização por pastas e tags',
      'Pesquisa com OCR',
      'Upload drag and drop',
      'Versionamento',
      'Compartilhamento',
      'Controle de permissões',
      'Auditoria e assinaturas',
      'Backup e criptografia',
    ],
  },
  {
    id: 'lgpd',
    icon: ShieldCheck,
    title: 'Sistema LGPD',
    tagline: 'Conformidade total',
    description: 'Inventário de dados, consentimentos, titulares, solicitações e dashboard de conformidade.',
    features: [
      'Inventário de dados',
      'Consentimentos e titulares',
      'Solicitações e anonimização',
      'Base legal',
      'Cookies e auditoria',
      'Incidentes registrados',
      'Operadores e controladores',
      'Dashboard de conformidade',
    ],
  },
];

export default function Modules() {
  const [active, setActive] = useState('escritorios');
  const activeModule = modules.find((m) => m.id === active)!;

  return (
    <section id="modulos" className="py-24 bg-[#f5f5f5]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[640px] mx-auto">
          <span data-animate="fade-up" className="section-label">Módulos integrados</span>
          <h2
            data-animate="fade-up"
            data-delay="100"
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#0c0a09] mt-4 mb-4"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Cinco módulos, um ecossistema
          </h2>
          <p data-animate="fade-up" data-delay="200" className="text-[#4e4e4e] text-[16px] leading-[1.6]">
            Cada módulo funciona de forma independente, mas juntos criam um ecossistema jurídico poderoso.
          </p>
        </div>

        {/* Module tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-animate="fade-up" data-delay="300">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => setActive(module.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-medium transition-all duration-200 ${
                active === module.id
                  ? 'bg-[#292524] text-white'
                  : 'bg-white text-[#4e4e4e] border border-[#e7e5e4] hover:border-[#d6d3d1]'
              }`}
            >
              <module.icon className="w-4 h-4" />
              {module.title}
            </button>
          ))}
        </div>

        {/* Active module content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div key={active} className="flex flex-col gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white border border-[#e7e5e4] flex items-center justify-center shadow-sm">
              <activeModule.icon className="w-7 h-7 text-[#292524]" />
            </div>
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.96px] text-[#a8a29e]">
                {activeModule.tagline}
              </span>
              <h3
                className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[#0c0a09] mt-2 mb-3"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
              >
                {activeModule.title}
              </h3>
              <p className="text-[16px] text-[#4e4e4e] leading-[1.6]">{activeModule.description}</p>
            </div>
            <a href="#comecar" className="btn-primary text-[14px] self-start mt-2">
              Explorar módulo
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div key={`${active}-features`} className="grid sm:grid-cols-2 gap-3">
            {activeModule.features.map((feature, i) => (
              <div
                key={feature}
                data-animate="scale-in"
                data-delay={i * 60}
                className="card-base p-4 flex items-start gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#292524] mt-2 shrink-0" />
                <span className="text-[14px] text-[#292524] font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
