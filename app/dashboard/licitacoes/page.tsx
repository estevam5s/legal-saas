'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, Landmark, AlertCircle, FileText, Building2, Calendar, CheckCircle2, Clock, Award, Bell } from 'lucide-react';

const editais = [
  { numero: 'Pregão Eletrônico 045/2026', orgao: 'Prefeitura de São Paulo', valor: 'R$ 2.4M', abertura: '22/03/2026', status: 'Aberto' },
  { numero: 'Concorrência 012/2026', orgao: 'Governo do Estado de SP', valor: 'R$ 8.7M', abertura: '05/04/2026', status: 'Aberto' },
  { numero: 'Tomada de Preços 078/2025', orgao: 'TRF 3ª Região', valor: 'R$ 1.2M', abertura: '28/02/2026', status: 'Em análise' },
  { numero: 'Dispensa 234/2025', orgao: 'Municipal de Campinas', valor: 'R$ 350K', abertura: '15/01/2026', status: 'Vencida' },
  { numero: 'Pregão Presencial 112/2025', orgao: 'DER-SP', valor: 'R$ 5.3M', abertura: '20/12/2025', status: 'Vencida' },
];

const orgaos = [
  { nome: 'Prefeitura de São Paulo', tipo: 'Municipal', editais: 12, ultimo: '22/03/2026' },
  { nome: 'Governo do Estado de SP', tipo: 'Estadual', editais: 8, ultimo: '05/04/2026' },
  { nome: 'TRF 3ª Região', tipo: 'Federal', editais: 4, ultimo: '28/02/2026' },
  { nome: 'Municipal de Campinas', tipo: 'Municipal', editais: 3, ultimo: '15/01/2026' },
  { nome: 'DER-SP', tipo: 'Estadual', editais: 6, ultimo: '20/12/2025' },
];

const propostas = [
  { edital: 'Pregão 045/2026', valor: 'R$ 2.380.000', entrega: '20/03/2026', status: 'Em elaboração' },
  { edital: 'Concorrência 012/2026', valor: 'R$ 8.650.000', entrega: '02/04/2026', status: 'Em elaboração' },
  { edital: 'Tomada 078/2025', valor: 'R$ 1.180.000', entrega: '26/02/2026', status: 'Enviada' },
];

const certidoes = [
  { tipo: 'CND Federal', orgao: 'Receita Federal', validade: '15/06/2026', status: 'Válida' },
  { tipo: 'CND Estadual', orgao: 'PFE/SP', validade: '20/05/2026', status: 'Válida' },
  { tipo: 'CND Municipal', orgao: 'PMSP', validade: '10/04/2026', status: 'Válida' },
  { tipo: 'FGTS', orgao: 'Caixa', validade: '05/03/2026', status: 'Vencida' },
  { tipo: 'Trabalhista', orgao: 'TST', validade: '12/07/2026', status: 'Válida' },
];

const cronograma = [
  { edital: 'Pregão 045/2026', evento: 'Abertura das propostas', data: '22/03/2026 09:00', dias: 3 },
  { edital: 'Concorrência 012/2026', evento: 'Sessão pública', data: '05/04/2026 14:00', dias: 17 },
  { edital: 'Tomada 078/2025', evento: 'Julgamento', data: '28/02/2026 10:00', dias: -19 },
];

const resultados = [
  { edital: 'Pregão 112/2025 — DER-SP', valor: 'R$ 5.3M', resultado: 'Vencido', data: '20/12/2025' },
  { edital: 'Dispensa 234/2025 — Campinas', valor: 'R$ 350K', resultado: 'Não selecionado', data: '15/01/2026' },
  { edital: 'Pregão 089/2025 — PMSP', valor: 'R$ 1.8M', resultado: 'Vencedor', data: '10/11/2025' },
];

const statusV: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  'Aberto': 'success', 'Em análise': 'info', 'Vencida': 'default', 'Válida': 'success',
  'Em elaboração': 'warning', 'Enviada': 'info', 'Vencedor': 'success', 'Não selecionado': 'default',
};

export default function LicitaçõesPage() {
  const [active, setActive] = useState('editais');

  useEffect(() => {
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(50), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Licitações"
      description="Editais, órgãos, propostas, certidões e resultados"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Cadastrar edital</button>}
      tabs={[
        { id: 'editais', label: 'Editais', icon: FileText },
        { id: 'orgaos', label: 'Órgãos Públicos', icon: Building2 },
        { id: 'propostas', label: 'Propostas', icon: Landmark },
        { id: 'certidoes', label: 'Certidões', icon: CheckCircle2 },
        { id: 'cronograma', label: 'Cronograma', icon: Calendar },
        { id: 'resultados', label: 'Resultados', icon: Award },
      ]}
    >
      {(tab) => {
        if (tab === 'editais') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Abertos" value={2} icon={Landmark} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Em análise" value={1} icon={Clock} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Vencidas" value={2} icon={AlertCircle} color="text-stone-600" bg="bg-stone-100" />
                <StatCard label="Taxa de êxito" value="34%" icon={Award} color="text-violet-600" bg="bg-violet-50" />
              </Grid>
              <SectionCard title="Editais">
                <Table
                  headers={['Edital', 'Órgão', 'Valor', 'Abertura', 'Status']}
                  rows={editais.map((e) => [
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{e.numero}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{e.orgao}</span>,
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{e.valor}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{e.abertura}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${statusV[e.status] === 'success' ? 'bg-emerald-50 text-emerald-700' : statusV[e.status] === 'info' ? 'bg-blue-50 text-blue-700' : 'bg-stone-100 text-stone-600'}`}>{e.status}</span>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'orgaos') {
          return (
            <SectionCard title="Órgãos públicos cadastrados">
              <Table
                headers={['Órgão', 'Tipo', 'Editais', 'Último edital']}
                rows={orgaos.map((o) => [
                  <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-[#f0efed] flex items-center justify-center"><Building2 className="w-4 h-4 text-[#292524]" /></div><span className="text-[14px] font-semibold text-[#0c0a09]">{o.nome}</span></div>,
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700">{o.tipo}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{o.editais}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{o.ultimo}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'propostas') {
          return (
            <SectionCard title="Propostas">
              <Table
                headers={['Edital', 'Valor', 'Entrega', 'Status']}
                rows={propostas.map((p) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{p.edital}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{p.valor}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{p.entrega}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.status === 'Enviada' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{p.status}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'certidoes') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={3}>
                <StatCard label="Válidas" value={4} icon={CheckCircle2} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Vencidas" value={1} icon={AlertCircle} color="text-red-600" bg="bg-red-50" />
                <StatCard label="Vencendo (30d)" value={0} icon={Clock} color="text-amber-600" bg="bg-amber-50" />
              </Grid>
              <SectionCard title="Certidões">
                <Table
                  headers={['Tipo', 'Órgão', 'Validade', 'Status']}
                  rows={certidoes.map((c) => [
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{c.tipo}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.orgao}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.validade}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${c.status === 'Válida' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{c.status}</span>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'cronograma') {
          return (
            <SectionCard title="Cronograma de licitações">
              <div className="p-6 flex flex-col gap-4">
                {cronograma.map((c, i) => (
                  <div key={i} data-row className="flex items-center gap-4 p-3 rounded-xl border border-[#f0efed] hover:shadow-sm transition-all">
                    <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 ${c.dias < 0 ? 'bg-stone-100' : c.dias <= 7 ? 'bg-red-50' : 'bg-blue-50'}`}>
                      <span className={`text-[16px] font-semibold leading-none ${c.dias < 0 ? 'text-stone-600' : c.dias <= 7 ? 'text-red-600' : 'text-blue-600'}`}>{Math.abs(c.dias)}</span>
                      <span className="text-[9px] text-[#777169] mt-0.5">{c.dias < 0 ? 'pass' : 'dias'}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[14px] font-semibold text-[#0c0a09]">{c.evento}</h4>
                      <p className="text-[12px] text-[#777169]">{c.edital} · {c.data}</p>
                    </div>
                    {c.dias <= 7 && c.dias >= 0 && <Bell className="w-4 h-4 text-red-500" />}
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Resultados">
            <Table
              headers={['Edital', 'Valor', 'Resultado', 'Data']}
              rows={resultados.map((r) => [
                <span className="text-[14px] font-semibold text-[#0c0a09]">{r.edital}</span>,
                <span className="text-[14px] font-semibold text-[#0c0a09]">{r.valor}</span>,
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${r.resultado === 'Vencedor' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{r.resultado}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{r.data}</span>,
              ])}
            />
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
