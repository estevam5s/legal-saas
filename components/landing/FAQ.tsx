'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Preciso instalar algum software?',
    answer: 'Não. A Lexia é 100% na nuvem. Você acessa de qualquer navegador, em qualquer dispositivo, sem instalação.',
  },
  {
    question: 'Como funciona o período de teste?',
    answer: 'Você tem 14 dias grátis com acesso a todos os recursos. Não pedimos cartão de crédito para começar o teste.',
  },
  {
    question: 'Meus dados estão seguros?',
    answer: 'Sim. Usamos criptografia ponta a ponta, backups automáticos diários e somos totalmente conformes com a LGPD. Nossos data centers têm certificação ISO 27001.',
  },
  {
    question: 'Posso migrar meus dados existentes?',
    answer: 'Claro. Oferecemos importação gratuita de dados de outras plataformas. Nossa equipe de onboarding ajuda em todo o processo de migração.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Sim. Não há fidelidade. Você pode cancelar a qualquer momento diretamente no painel, sem multa ou taxas adicionais.',
  },
  {
    question: 'A Lexia serve para escritórios pequenos?',
    answer: 'Sim. Temos planos para escritórios de todos os tamanhos, desde profissionais autônomos até grandes redes com centenas de advogados.',
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'Oferecemos suporte por e-mail em todos os planos e suporte prioritário 24/7 nos planos Professional e Enterprise. Nossa equipe inclui especialistas do setor jurídico.',
  },
  {
    question: 'A assinatura digital tem validade jurídica?',
    answer: 'Sim. Nossas assinaturas eletrônicas e digitais seguem a MP 2.200-2 e a Lei 14.063/2020, com registro de IP, data/hora e certificado de auditoria.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-16">
          <span data-animate="fade-up" className="section-label">FAQ</span>
          <h2
            data-animate="fade-up"
            data-delay="100"
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#0c0a09] mt-4 mb-4"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Perguntas frequentes
          </h2>
          <p data-animate="fade-up" data-delay="200" className="text-[#4e4e4e] text-[16px] leading-[1.6]">
            Tudo que você precisa saber antes de começar.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              data-animate="fade-up"
              data-delay={i * 50}
              className="card-base overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-[15px] font-semibold text-[#0c0a09]">{faq.question}</span>
                {open === i ? (
                  <Minus className="w-4 h-4 text-[#777169] shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-[#777169] shrink-0" />
                )}
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-[14px] text-[#4e4e4e] leading-[1.6] animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
