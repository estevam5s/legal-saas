'use client';

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
  Scale, FileSignature, Wallet, Users, TrendingUp, ArrowUpRight, ArrowDownRight,
  Clock, CheckCircle2, AlertCircle, Calendar, ChevronRight, Activity, Bell, FileText, Landmark,
} from 'lucide-react';

const kpis = [
  { label: 'Processos ativos', value: 248, prefix: '', trend: 12, up: true, icon: Scale, color: 'text-blue-600', bg: 'bg-blue-50', spark: [20, 35, 28, 42, 38, 50, 48, 62, 58, 70] },
  { label: 'Assinaturas pendentes', value: 12, prefix: '', trend: 8, up: false, icon: FileSignature, color: 'text-emerald-600', bg: 'bg-emerald-50', spark: [40, 38, 42, 35, 30, 28, 25, 22, 18, 12] },
  { label: 'Faturamento (mês)', value: 84200, prefix: 'R$ ', trend: 24, up: true, icon: Wallet, color: 'text-violet-600', bg: 'bg-violet-50', spark: [30, 42, 38, 50, 55, 62, 68, 75, 82, 90] },
  { label: 'Clientes ativos', value: 89, prefix: '', trend: 5, up: true, icon: Users, color: 'text-amber-600', bg: 'bg-amber-50', spark: [50, 52, 55, 58, 60, 62, 65, 70, 75, 80] },
];

const timeline = [
  { time: '09:42', title: 'Nova movimentação no processo #0012587', desc: 'TJSP — Audiência de conciliação marcada para 15/03', icon: Scale, color: 'bg-blue-100 text-blue-600' },
  { time: '08:15', title: 'Documento assinado por Maria Silva', desc: 'Contrato de honorários — assinatura eletrônica concluída', icon: FileSignature, color: 'bg-emerald-100 text-emerald-600' },
  { time: 'Ontem', title: 'Edital publicado — Pregão Eletrônico nº 045/2026', desc: 'Prefeitura de São Paulo — Abertura em 7 dias', icon: AlertCircle, color: 'bg-amber-100 text-amber-600' },
  { time: 'Ontem', title: 'Pagamento recebido — R$ 12.500,00', desc: 'Cliente: Construtora Alvorada S.A. — Fatura #2024-089', icon: Wallet, color: 'bg-violet-100 text-violet-600' },
  { time: '2 dias', title: 'Solicitação LGPD registrada', desc: 'Titular solicitou acesso aos dados — prazo de 15 dias', icon: CheckCircle2, color: 'bg-stone-100 text-stone-600' },
];

const events = [
  { day: '12', month: 'Mar', title: 'Audiência — Silva vs. Banco XYZ', time: '14:00', location: 'Fórum Central — Sala 305' },
  { day: '15', month: 'Mar', title: 'Prazo — Recurso de Apelação', time: '23:59', location: 'TJSP — 2ª Câmara' },
  { day: '18', month: 'Mar', title: 'Reunião — Construtora Alvorada', time: '10:00', location: 'Escritório — Sala 4' },
  { day: '22', month: 'Mar', title: 'Abertura de Edital — Pregão 045/2026', time: '09:00', location: 'Portal ComprasNet' },
];

const widgets = [
  { label: 'Processos por área', value: 'Cível 45%', icon: Scale },
  { label: 'Audiências este mês', value: '18', icon: Calendar },
  { label: 'Documentos assinados', value: '1.432', icon: FileText },
  { label: 'Licitações ativas', value: '5', icon: Landmark },
];

export default function DashboardPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({ targets: '[data-kpi]', opacity: [0, 1], translateY: [24, 0], duration: 600, delay: anime.stagger(100), easing: 'easeOutCubic' });
    anime({ targets: '[data-bar]', translateY: [100, 0], opacity: [0, 1], duration: 800, delay: anime.stagger(60, { start: 400 }), easing: 'easeOutCubic' });
    anime({ targets: '[data-timeline]', opacity: [0, 1], translateX: [-20, 0], duration: 500, delay: anime.stagger(100, { start: 300 }), easing: 'easeOutCubic' });
    anime({ targets: '[data-event]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(80, { start: 500 }), easing: 'easeOutCubic' });
    anime({ targets: '[data-widget]', opacity: [0, 1], scale: [0.95, 1], duration: 500, delay: anime.stagger(60, { start: 600 }), easing: 'easeOutCubic' });

    document.querySelectorAll('[data-countup]').forEach((el) => {
      const target = parseInt(el.getAttribute('data-countup') || '0', 10);
      const prefix = el.getAttribute('data-prefix') || '';
      const obj = { val: 0 };
      anime({ targets: obj, val: target, duration: 1200, delay: 300, easing: 'easeOutExpo', round: 1, update: () => { el.textContent = prefix + obj.val.toLocaleString('pt-BR'); } });
    });
  }, []);

  return (
    <div ref={rootRef} className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold text-[#0c0a09] tracking-tight">Bom dia, Ricardo</h1>
          <p className="text-[14px] text-[#777169] mt-0.5">Você tem 8 notificações e 3 prazos críticos esta semana.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-lg text-[14px] font-medium text-[#4e4e4e] border border-[#e7e5e4] bg-white hover:bg-[#f5f5f5] transition-colors">Exportar</button>
          <button className="btn-primary text-[14px]">Novo processo</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} data-kpi className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              <div className={`flex items-center gap-0.5 text-[12px] font-semibold px-2 py-1 rounded-md ${kpi.up ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'}`}>
                {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.trend}%
              </div>
            </div>
            <div className="text-[28px] font-semibold text-[#0c0a09] leading-none mb-1">
              <span data-countup={kpi.value} data-prefix={kpi.prefix}>{kpi.prefix}0</span>
            </div>
            <div className="text-[13px] text-[#777169] mb-3">{kpi.label}</div>
            <div className="flex items-end gap-0.5 h-8">
              {kpi.spark.map((h, i) => (
                <div key={i} data-bar className="flex-1 rounded-sm bg-[#f0efed]" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {widgets.map((w) => (
          <div key={w.label} data-widget className="bg-white rounded-2xl border border-[#e7e5e4] p-4 hover:shadow-md transition-shadow flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center shrink-0">
              <w.icon className="w-5 h-5 text-[#292524]" />
            </div>
            <div>
              <div className="text-[18px] font-semibold text-[#0c0a09] leading-none">{w.value}</div>
              <div className="text-[11px] text-[#777169] mt-1">{w.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#e7e5e4] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[16px] font-semibold text-[#0c0a09]">Movimentações processuais</h3>
              <p className="text-[13px] text-[#777169] mt-0.5">Últimos 12 meses</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-[12px] text-[#4e4e4e]"><span className="w-2.5 h-2.5 rounded-sm bg-[#292524]" />Cível</span>
              <span className="flex items-center gap-1.5 text-[12px] text-[#4e4e4e]"><span className="w-2.5 h-2.5 rounded-sm bg-[#a8a29e]" />Trabalhista</span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-56">
            {[
              { civel: 40, trab: 25 }, { civel: 55, trab: 30 }, { civel: 45, trab: 35 }, { civel: 70, trab: 40 },
              { civel: 50, trab: 28 }, { civel: 80, trab: 45 }, { civel: 65, trab: 35 }, { civel: 75, trab: 50 },
              { civel: 60, trab: 40 }, { civel: 85, trab: 55 }, { civel: 70, trab: 42 }, { civel: 90, trab: 60 },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 h-48">
                  <div data-bar className="flex-1 rounded-t-md bg-[#292524]" style={{ height: `${bar.civel}%` }} />
                  <div data-bar className="flex-1 rounded-t-md bg-[#a8a29e]" style={{ height: `${bar.trab}%` }} />
                </div>
                <span className="text-[10px] text-[#a8a29e]">{['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e7e5e4] p-6">
          <h3 className="text-[16px] font-semibold text-[#0c0a09] mb-1">Distribuição</h3>
          <p className="text-[13px] text-[#777169] mb-6">Por área de atuação</p>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Cível', value: 45, color: 'bg-[#292524]', count: 112 },
              { label: 'Trabalhista', value: 30, color: 'bg-[#57534e]', count: 74 },
              { label: 'Tributário', value: 15, color: 'bg-[#a8a29e]', count: 37 },
              { label: 'Empresarial', value: 7, color: 'bg-[#d6d3d1]', count: 17 },
              { label: 'Outros', value: 3, color: 'bg-[#e7e5e4]', count: 8 },
            ].map((item) => (
              <div key={item.label} data-event>
                <div className="flex justify-between text-[13px] mb-1.5">
                  <span className="text-[#4e4e4e]">{item.label}</span>
                  <span className="font-semibold text-[#0c0a09]">{item.count} ({item.value}%)</span>
                </div>
                <div className="h-2 rounded-full bg-[#f0efed] overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full transition-all duration-700`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline + Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#e7e5e4] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[16px] font-semibold text-[#0c0a09]">Atividades recentes</h3>
            <button className="text-[13px] font-medium text-[#777169] hover:text-[#0c0a09] flex items-center gap-1">Ver tudo <ChevronRight className="w-3.5 h-3.5" /></button>
          </div>
          <div className="flex flex-col gap-1">
            {timeline.map((item, i) => (
              <div key={i} data-timeline className="flex gap-4 p-3 rounded-lg hover:bg-[#f5f5f5] transition-colors">
                <div className={`w-9 h-9 rounded-lg ${item.color} flex items-center justify-center shrink-0`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[14px] font-semibold text-[#0c0a09] truncate">{item.title}</h4>
                    <span className="text-[11px] text-[#a8a29e] whitespace-nowrap">{item.time}</span>
                  </div>
                  <p className="text-[13px] text-[#777169] mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e7e5e4] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[16px] font-semibold text-[#0c0a09]">Próximos eventos</h3>
            <Calendar className="w-4 h-4 text-[#a8a29e]" />
          </div>
          <div className="flex flex-col gap-3">
            {events.map((event, i) => (
              <div key={i} data-event className="flex gap-3 p-3 rounded-xl border border-[#f0efed] hover:border-[#d6d3d1] hover:shadow-sm transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-[#f5f5f5] flex flex-col items-center justify-center shrink-0">
                  <span className="text-[18px] font-semibold text-[#0c0a09] leading-none">{event.day}</span>
                  <span className="text-[10px] text-[#777169] uppercase mt-0.5">{event.month}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-semibold text-[#0c0a09] leading-tight mb-1">{event.title}</h4>
                  <div className="flex items-center gap-3 text-[11px] text-[#777169]">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{event.time}</span>
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
