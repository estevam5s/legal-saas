'use client';

import React from 'react';

const stats = [
  { value: '2.500+', label: 'Escritórios ativos' },
  { value: '1.2M', label: 'Processos gerenciados' },
  { value: '98%', label: 'Retenção de clientes' },
  { value: '24/7', label: 'Suporte dedicado' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-[#f5f5f5]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-animate="fade-up"
              data-delay={i * 100}
              className="text-center"
            >
              <div
                className="text-[clamp(2.5rem,5vw,3.5rem)] leading-none tracking-[-0.02em] text-[#0c0a09] mb-2"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
              >
                {stat.value}
              </div>
              <div className="text-[14px] text-[#777169]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
