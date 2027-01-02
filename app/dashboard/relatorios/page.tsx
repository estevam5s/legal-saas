'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard } from '@/components/dashboard/tabs';
import { Download, TrendingUp, TrendingDown, Scale, Wallet, Users, FileSignature, BarChart3, FileText } from 'lucide-react';

export default function RelatoriosPage() {
  const [active, setActive] = useState('juridicos');

  useEffect(() => {
    anime({ targets: '[data-bar]', translateY: [60, 0], opacity: [0, 1], duration: 600, delay: anime.stagger(40), easing: 'easeOutCubic' });
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(60), easing: 'easeOutCubic' });
  }, [active]);

  const relatorios = [
    { titulo: 'Produtividade da Equipe', desc: 'Análise de produtividade mensal', icon: Users, cor: 'text-blue-600 bg-blue-50', cat: 'juridicos' },
    { titulo: 'Relatório de Processos', desc: 'Situação de todos os processos', icon: Scale, cor: 'text-violet-600 bg-violet-50', cat: 'juridicos' },
    { titulo: 'Relatório Financeiro', desc: 'Receitas e despesas detalhadas', icon: Wallet, cor: 'text-emerald-600 bg-emerald-50', cat: 'financeiros' },
    { titulo: 'Fluxo de Caixa', desc: 'Entradas e saídas mensais', icon: BarChart3, cor: 'text-emerald-600 bg-emerald-50', cat: 'financeiros' },
    { titulo: 'Relatório Gerencial', desc: 'Visão executiva do escritório', icon: FileText, cor: 'text-amber-600 bg-amber-50', cat: 'gerenciais' },
    { titulo: 'Indicadores (KPIs)', desc: 'Métricas-chave de performance', icon: BarChart3, cor: 'text-amber-600 bg-amber-50', cat: 'gerenciais' },
  ];

  return (
    <TabbedPage
      title="Relatórios"
      description="Jurídicos, financeiros, gerenciais e exportações"
      actions={<button className="px-4 py-2 rounded-lg text-[14px] font-medium text-[#4e4e4e] border border-[#e7e5e4] bg-white hover:bg-[#f5f5f5] flex items-center gap-2"><Download className="w-4 h-4" />Exportar tudo</button>}
      tabs={[
        { id: 'juridicos', label: 'Jurídicos', icon: Scale },
        { id: 'financeiros', label: 'Financeiros', icon: Wallet },
        { id: 'gerenciais', label: 'Gerenciais', icon: BarChart3 },
        { id: 'exportacoes', label: 'Exportações', icon: Download },
      ]}
    >
      {(tab) => {
        if (tab === 'exportacoes') {
          return (
            <SectionCard title="Exportações disponíveis">
              <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {['Processos (PDF)', 'Processos (Excel)', 'Financeiro (PDF)', 'Financeiro (Excel)', 'Relatório Gerencial (PDF)', 'KPIs (Excel)'].map((exp) => (
                  <div key={exp} data-card className="flex items-center gap-3 p-4 rounded-xl border border-[#e7e5e4] hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center"><Download className="w-5 h-5 text-[#292524]" /></div>
                    <div className="flex-1"><h4 className="text-[14px] font-semibold text-[#0c0a09]">{exp}</h4><p className="text-[11px] text-[#777169]">Clique para baixar</p></div>
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        }
        return (
          <div className="flex flex-col gap-6">
            <Grid cols={4}>
              <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5"><TrendingUp className="w-5 h-5 mb-3 text-emerald-600" /><div className="text-[24px] font-semibold text-[#0c0a09] leading-none">+18%</div><div className="text-[12px] text-[#777169] mt-1">Produtividade</div></div>
              <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5"><TrendingUp className="w-5 h-5 mb-3 text-emerald-600" /><div className="text-[24px] font-semibold text-[#0c0a09] leading-none">94%</div><div className="text-[12px] text-[#777169] mt-1">Satisfação</div></div>
              <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5"><TrendingDown className="w-5 h-5 mb-3 text-red-600" /><div className="text-[24px] font-semibold text-[#0c0a09] leading-none">-12%</div><div className="text-[12px] text-[#777169] mt-1">Custos</div></div>
              <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5"><TrendingUp className="w-5 h-5 mb-3 text-emerald-600" /><div className="text-[24px] font-semibold text-[#0c0a09] leading-none">98%</div><div className="text-[12px] text-[#777169] mt-1">Retenção</div></div>
            </Grid>
            <SectionCard title="Evolução mensal — 12 meses">
              <div className="p-6 flex items-end gap-2 h-48">
                {[40, 55, 45, 70, 50, 80, 65, 75, 60, 85, 70, 90].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1"><div data-bar className="w-full rounded-t-md bg-gradient-to-t from-[#292524] to-[#57534e]" style={{ height: `${h}%` }} /><span className="text-[10px] text-[#a8a29e]">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span></div>
                ))}
              </div>
            </SectionCard>
            <div className="grid md:grid-cols-2 gap-4">
              {relatorios.filter((r) => r.cat === tab).map((r) => (
                <div key={r.titulo} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl ${r.cor} flex items-center justify-center shrink-0`}><r.icon className="w-6 h-6" /></div>
                  <div className="flex-1"><h3 className="text-[14px] font-semibold text-[#0c0a09]">{r.titulo}</h3><p className="text-[12px] text-[#777169] mt-0.5">{r.desc}</p></div>
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5] flex items-center gap-1.5"><Download className="w-3.5 h-3.5" />PDF</button>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    </TabbedPage>
  );
}
