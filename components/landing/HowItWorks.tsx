'use client';

import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Cadastre seu escritório',
    description: 'Crie sua conta em minutos e importe dados existentes. Sem instalação, sem complicação.',
  },
  {
    number: '02',
    title: 'Configure seus módulos',
    description: 'Ative apenas os módulos que você precisa. Comece simples e expanda conforme cresce.',
  },
  {
    number: '03',
    title: 'Convide sua equipe',
    description: 'Adicione usuários, defina permissões e atribua responsabilidades com poucos cliques.',
  },
  {
    number: '04',
    title: 'Trabalhe com tranquilidade',
    description: 'Gerencie tudo em um só lugar com automações, alertas e relatórios em tempo real.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 max-w-[640px] mx-auto">
          <span data-animate="fade-up" className="section-label">Como funciona</span>
          <h2
            data-animate="fade-up"
            data-delay="100"
            className="text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#0c0a09] mt-4 mb-4"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Comece em minutos
          </h2>
          <p data-animate="fade-up" data-delay="200" className="text-[#4e4e4e] text-[16px] leading-[1.6]">
            Quatro passos simples para transformar a gestão do seu escritório.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              data-animate="fade-up"
              data-delay={i * 120}
              className="flex flex-col gap-4"
            >
              <div
                className="text-[clamp(3rem,5vw,4rem)] leading-none text-[#e7e5e4]"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
              >
                {step.number}
              </div>
              <h3 className="text-[17px] font-semibold text-[#0c0a09]">{step.title}</h3>
              <p className="text-[14px] text-[#4e4e4e] leading-[1.6]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
