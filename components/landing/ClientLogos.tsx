'use client';

import React from 'react';

const clients = [
  'Vieira & Associados',
  'Mendonça Advogados',
  'Costa Legal',
  'Ribeiro Sociedade',
  'Almeida Jurídico',
  'Pereira & Filhos',
];

export default function ClientLogos() {
  return (
    <section className="py-16 border-y border-[#e7e5e4] bg-white">
      <div className="max-w-[1100px] mx-auto px-6">
        <p className="text-center text-[12px] font-semibold uppercase tracking-[0.96px] text-[#a8a29e] mb-8">
          Escritórios que confiam na Lexia
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-6 items-center">
          {clients.map((client, i) => (
            <div
              key={client}
              data-animate="fade-up"
              data-delay={i * 60}
              className="text-center text-[15px] font-medium text-[#a8a29e] hover:text-[#292524] transition-colors"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
