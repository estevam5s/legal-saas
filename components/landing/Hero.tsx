'use client';

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { ArrowRight, ChevronRight, Scale, FileText, ShieldCheck, Clock, TrendingUp, Users } from 'lucide-react';

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tl = anime.timeline({ easing: 'easeOutCubic', duration: 700 });

    tl.add({
      targets: '[data-hero="badge"]',
      opacity: [0, 1],
      translateY: [-12, 0],
      duration: 500,
    })
      .add(
        {
          targets: '[data-hero="title"]',
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 800,
        },
        '-=300'
      )
      .add(
        {
          targets: '[data-hero="subtitle"]',
          opacity: [0, 1],
          translateY: [20, 0],
        },
        '-=400'
      )
      .add(
        {
          targets: '[data-hero="cta"]',
          opacity: [0, 1],
          translateY: [16, 0],
        },
        '-=400'
      )
      .add(
        {
          targets: '[data-hero="trust"]',
          opacity: [0, 1],
          translateY: [12, 0],
        },
        '-=400'
      )
      .add(
        {
          targets: '[data-hero="frame"]',
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 900,
        },
        '-=500'
      )
      .add(
        {
          targets: '[data-hero="card"]',
          opacity: [0, 1],
          translateY: [20, 0],
          delay: anime.stagger(120),
          duration: 600,
        },
        '-=600'
      );

    // Floating animation for the dashboard mockup
    anime({
      targets: '[data-hero="frame"]',
      translateY: [0, -10, 0],
      duration: 6000,
      easing: 'easeInOutSine',
      loop: true,
      delay: 1500,
    });
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen bg-[#f7f9fc] text-[#0c0a09] overflow-hidden flex flex-col items-center"
    >
      {/* Soft background gradients */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50 via-blue-100/60 to-transparent pointer-events-none" />
      <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] rounded-full bg-blue-200/40 blur-[100px] pointer-events-none animate-orb-drift" />
      <div className="absolute top-[-100px] right-[-150px] w-[400px] h-[400px] rounded-full bg-emerald-200/40 blur-[100px] pointer-events-none animate-orb-drift" style={{ animationDelay: '3s' }} />

      {/* Hero content */}
      <div className="relative z-10 text-center pt-32 md:pt-40 pb-12 px-6 flex flex-col gap-6 max-w-[1100px] mx-auto w-full">
        {/* Badge */}
        <div
          data-hero="badge"
          style={{ opacity: 0 }}
          className="bg-white w-fit mx-auto px-2 py-1.5 rounded-full inline-flex items-center gap-2 shadow-lg shadow-blue-500/10 border border-white"
        >
          <span className="bg-gradient-to-br from-[#292524] to-[#44403c] text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-widest">
            Novo
          </span>
          <span className="text-[14px] font-medium text-[#292524] pr-2">
            Lançamos o módulo de conformidade LGPD
          </span>
        </div>

        {/* Title */}
        <h1
          data-hero="title"
          style={{ opacity: 0 }}
          className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium tracking-tight text-[#0c0a09] leading-[1.05]"
        >
          A gestão jurídica do seu escritório,
          <br />
          <span style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300, fontStyle: 'italic' }}>
            simplificada.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          data-hero="subtitle"
          style={{ opacity: 0 }}
          className="text-[clamp(1rem,1.4vw,1.25rem)] text-[#4e4e4e] font-medium max-w-[640px] mx-auto leading-relaxed"
        >
          Assuma o controle do seu escritório com a Lexia — a plataforma jurídica
          de próxima geração para simplificar, automatizar e elevar a sua operação.
        </p>

        {/* CTA */}
        <div data-hero="cta" style={{ opacity: 0 }} className="flex gap-3 justify-center pt-2">
          <a
            href="#comecar"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-gradient-to-br from-[#292524] via-[#3f3a34] to-[#57534e] text-white text-[15px] font-semibold shadow-lg shadow-stone-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Começar grátis
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#demo"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white text-[#0c0a09] text-[15px] font-semibold border border-[#e7e5e4] shadow-sm hover:bg-[#f5f5f5] hover:-translate-y-0.5 transition-all"
          >
            Ver demonstração
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Trust line */}
        <div
          data-hero="trust"
          style={{ opacity: 0 }}
          className="flex items-center justify-center gap-6 pt-2 text-[13px] text-[#777169]"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Sem cartão de crédito
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            14 dias grátis
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Conformidade LGPD
          </span>
        </div>
      </div>

      {/* Dashboard UI mockup */}
      <div className="w-full max-w-[1100px] mx-auto px-6 pb-20 relative z-10">
        <div
          data-hero="frame"
          style={{ opacity: 0 }}
          className="rounded-2xl bg-white/70 backdrop-blur-lg p-3 md:p-4 border border-white shadow-2xl shadow-stone-900/10"
        >
          <DashboardMockup />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <div className="w-5 h-9 rounded-full border-2 border-[#a8a29e] flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-[#a8a29e] animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  const stats = [
    { icon: Scale, label: 'Processos ativos', value: '248', trend: '+12%', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: FileText, label: 'Assinaturas', value: '1.432', trend: '+8%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: ShieldCheck, label: 'Conformidade LGPD', value: '98%', trend: '+2%', color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: Users, label: 'Clientes', value: '89', trend: '+5%', color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  const bars = [40, 65, 45, 80, 55, 90, 70, 60, 85, 50, 75, 95];

  return (
    <div className="rounded-xl bg-white border border-[#f0efed] overflow-hidden">
      {/* Mock browser bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#f0efed] bg-[#fafafa]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
        </div>
        <div className="flex-1 mx-4 h-6 rounded-md bg-white border border-[#f0efed] flex items-center px-3">
          <span className="text-[11px] text-[#a8a29e]">app.lexia.com/dashboard</span>
        </div>
      </div>

      {/* Mock dashboard content */}
      <div className="flex">
        {/* Mini sidebar */}
        <div className="hidden md:flex flex-col gap-2 p-3 border-r border-[#f0efed] bg-[#fafafa] w-14">
          {[Scale, FileText, Clock, ShieldCheck, TrendingUp].map((Icon, i) => (
            <div
              key={i}
              data-hero="card"
              style={{ opacity: 0 }}
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                i === 0 ? 'bg-[#292524] text-white' : 'text-[#a8a29e] hover:bg-[#f0efed]'
              } transition-colors`}
            >
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 md:p-5">
          {/* KPI cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                data-hero="card"
                style={{ opacity: 0 }}
                className="rounded-xl border border-[#f0efed] p-3 hover:shadow-sm transition-shadow"
              >
                <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center mb-2`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-[20px] font-semibold text-[#0c0a09] leading-none">
                  {stat.value}
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-[#777169] truncate">{stat.label}</span>
                  <span className="text-[10px] font-semibold text-emerald-600">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart mock */}
          <div className="grid md:grid-cols-3 gap-3">
            <div
              data-hero="card"
              style={{ opacity: 0 }}
              className="md:col-span-2 rounded-xl border border-[#f0efed] p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-[13px] font-semibold text-[#0c0a09]">Movimentações processuais</div>
                  <div className="text-[11px] text-[#777169]">Últimos 12 meses</div>
                </div>
                <div className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  +24%
                </div>
              </div>
              <div className="flex items-end gap-1.5 h-32">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-[#292524] to-[#57534e]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div
              data-hero="card"
              style={{ opacity: 0 }}
              className="rounded-xl border border-[#f0efed] p-4"
            >
              <div className="text-[13px] font-semibold text-[#0c0a09] mb-3">Distribuição</div>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Cível', value: 45, color: 'bg-[#292524]' },
                  { label: 'Trabalhista', value: 30, color: 'bg-[#57534e]' },
                  { label: 'Tributário', value: 15, color: 'bg-[#a8a29e]' },
                  { label: 'Outros', value: 10, color: 'bg-[#e7e5e4]' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#4e4e4e]">{item.label}</span>
                      <span className="font-semibold text-[#0c0a09]">{item.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#f0efed] overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
