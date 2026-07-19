'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, Scale, Clock, AlertCircle, Calendar, Users, Wallet, Activity, ChevronRight, FileText, Gavel } from 'lucide-react';

const processos = [
  { numero: '0012587-92.2024.8.26.0100', cliente: 'Maria Silva vs. Banco XYZ', area: 'Cível', status: 'Em andamento', prazo: '15/03/2026', fase: 'Audiência de conciliação', prioridade: 'Alta' },
  { numero: '0012588-45.2024.8.26.0200', cliente: 'Construtora Alvorada S.A.', area: 'Trabalhista', status: 'Aguardando', prazo: '22/03/2026', fase: 'Recurso ordinário', prioridade: 'Média' },
  { numero: '0012589-12.2024.8.26.0300', cliente: 'Tech Solutions Ltda.', area: 'Tributário', status: 'Em andamento', prazo: '01/04/2026', fase: 'Perícia técnica', prioridade: 'Alta' },
  { numero: '0012590-78.2024.8.26.0400', cliente: 'João Pereira', area: 'Cível', status: 'Concluído', prazo: '10/02/2026', fase: 'Sentença proferida', prioridade: 'Baixa' },
  { numero: '0012591-34.2024.8.26.0500', cliente: 'Indústria Ferreira S.A.', area: 'Empresarial', status: 'Em andamento', prazo: '30/03/2026', fase: 'Instrução', prioridade: 'Média' },
  { numero: '0012593-56.2024.8.26.0700', cliente: 'Comércio & Cia Ltda.', area: 'Trabalhista', status: 'Em andamento', prazo: '18/04/2026', fase: 'Audiência inicial', prioridade: 'Alta' },
];

const andamentos = [
  { data: '10/03/2026 09:42', processo: '0012587-92.2024', descricao: 'Audiência de conciliação marcada', tipo: 'Audiência' },
  { data: '08/03/2026 14:20', processo: '0012588-45.2024', descricao: 'Petição de recurso ordinário protocolada', tipo: 'Petição' },
  { data: '05/03/2026 11:15', processo: '0012589-12.2024', descricao: 'Perito nomeado — laudo em 30 dias', tipo: 'Perícia' },
  { data: '03/03/2026 16:30', processo: '0012591-34.2024', descricao: 'Manifestação sobre laudo pericial', tipo: 'Petição' },
  { data: '01/03/2026 10:00', processo: '0012593-56.2024', descricao: 'Audiência inicial realizada', tipo: 'Audiência' },
];

const audiencias = [
  { data: '15/03/2026', hora: '14:00', processo: 'Silva vs. Banco XYZ', tipo: 'Conciliação', local: 'Fórum Central — Sala 305', status: 'Confirmada' },
  { data: '22/03/2026', hora: '09:30', processo: 'Comércio & Cia', tipo: 'Inicial', local: 'TRT — 2ª Região', status: 'Confirmada' },
  { data: '28/03/2026', hora: '13:00', processo: 'Tech Solutions', tipo: 'Instrução', local: 'Fórum Central — Sala 412', status: 'Agendada' },
  { data: '02/04/2026', hora: '10:00', processo: 'Indústria Ferreira', tipo: 'Oitativa de testemunhas', local: 'TJSP — 5ª Vara', status: 'Agendada' },
];

const prazos = [
  { processo: '0012588-45.2024', descricao: 'Recurso de Apelação', data: '22/03/2026', dias: 3, criticidade: 'Crítico' },
  { processo: '0012587-92.2024', descricao: 'Manifestação sobre laudo', data: '25/03/2026', dias: 6, criticidade: 'Alto' },
  { processo: '0012591-34.2024', descricao: 'Juntada de documentos', data: '30/03/2026', dias: 11, criticidade: 'Médio' },
  { processo: '0012593-56.2024', descricao: 'Contestação', data: '18/04/2026', dias: 30, criticidade: 'Baixo' },
];

const partes = [
  { processo: 'Silva vs. Banco XYZ', parte: 'Maria Silva', tipo: 'Autor', advogado: 'Ricardo Vieira' },
  { processo: 'Silva vs. Banco XYZ', parte: 'Banco XYZ S.A.', tipo: 'Réu', advogado: 'Não constituído' },
  { processo: 'Alvorada vs. Reclamante', parte: 'João Santos', tipo: 'Reclamante', advogado: 'Carolina Mendonça' },
  { processo: 'Alvorada vs. Reclamante', parte: 'Construtora Alvorada', tipo: 'Reclamado', advogado: 'Ricardo Vieira' },
];

const custas = [
  { processo: '0012587-92.2024', descricao: 'Custas iniciais', valor: 'R$ 1.280,00', data: '15/01/2026', status: 'Pago' },
  { processo: '0012588-45.2024', descricao: 'Preparo recursal', valor: 'R$ 820,00', data: '08/03/2026', status: 'Pago' },
  { processo: '0012589-12.2024', descricao: 'Honorários perito', valor: 'R$ 3.500,00', data: '05/03/2026', status: 'Pendente' },
  { processo: '0012591-34.2024', descricao: 'Custas de distribuição', valor: 'R$ 1.150,00', data: '01/03/2026', status: 'Pago' },
];

const statusV: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  'Em andamento': 'info', 'Aguardando': 'warning', 'Concluído': 'success', 'Arquivado': 'default',
  'Confirmada': 'success', 'Agendada': 'info', 'Crítico': 'error', 'Alto': 'warning', 'Médio': 'info', 'Baixo': 'default',
  'Pago': 'success', 'Pendente': 'warning',
};

export default function ProcessosPage() {
  const [active, setActive] = useState('processos');

  useEffect(() => {
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Processos"
      description="Gestão completa de processos, audiências, prazos e partes"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Novo processo</button>}
      tabs={[
        { id: 'processos', label: 'Processos', icon: Scale },
        { id: 'andamentos', label: 'Andamentos', icon: Activity },
        { id: 'audiencias', label: 'Audiências', icon: Gavel },
        { id: 'prazos', label: 'Prazos', icon: Clock },
        { id: 'partes', label: 'Partes', icon: Users },
        { id: 'custas', label: 'Custas', icon: Wallet },
      ]}
    >
      {(tab) => {
        if (tab === 'processos') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Ativos" value={248} icon={Scale} color="text-blue-600" bg="bg-blue-50" trend="+12" />
                <StatCard label="Aguardando" value={12} icon={Clock} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Concluídos" value={89} icon={FileText} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Prazos críticos" value={3} icon={AlertCircle} color="text-red-600" bg="bg-red-50" />
              </Grid>
              <SectionCard title="Todos os processos">
                <Table
                  headers={['Processo', 'Cliente', 'Área', 'Status', 'Prazo', 'Prioridade', '']}
                  rows={processos.map((p) => [
                    <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-[#f0efed] flex items-center justify-center"><Scale className="w-4 h-4 text-[#292524]" /></div><span className="font-mono text-[12px] text-[#0c0a09]">{p.numero}</span></div>,
                    <span className="text-[14px] text-[#292524] font-medium">{p.cliente}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{p.area}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${statusV[p.status] === 'info' ? 'bg-blue-50 text-blue-700' : statusV[p.status] === 'warning' ? 'bg-amber-50 text-amber-700' : statusV[p.status] === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{p.status}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{p.prazo}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.prioridade === 'Alta' ? 'bg-red-50 text-red-700' : p.prioridade === 'Média' ? 'bg-amber-50 text-amber-700' : 'bg-stone-100 text-stone-600'}`}>{p.prioridade}</span>,
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><ChevronRight className="w-4 h-4" /></button>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'andamentos') {
          return (
            <SectionCard title="Andamentos processuais recentes">
              <div className="p-6 flex flex-col gap-4">
                {andamentos.map((a, i) => (
                  <div key={i} data-row className="flex gap-4 p-3 rounded-lg hover:bg-[#f5f5f5] transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0"><Activity className="w-5 h-5 text-blue-600" /></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[14px] font-semibold text-[#0c0a09]">{a.descricao}</h4>
                        <span className="text-[11px] text-[#a8a29e]">{a.data}</span>
                      </div>
                      <p className="text-[13px] text-[#777169] mt-0.5">Processo {a.processo} · {a.tipo}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        }
        if (tab === 'audiencias') {
          return (
            <SectionCard title="Audiências agendadas">
              <Table
                headers={['Data', 'Hora', 'Processo', 'Tipo', 'Local', 'Status']}
                rows={audiencias.map((a) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{a.data}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{a.hora}</span>,
                  <span className="text-[13px] text-[#292524] font-medium">{a.processo}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{a.tipo}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{a.local}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${a.status === 'Confirmada' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>{a.status}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'prazos') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Críticos (≤3 dias)" value={1} icon={AlertCircle} color="text-red-600" bg="bg-red-50" />
                <StatCard label="Altos (≤7 dias)" value={1} icon={Clock} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Médios (≤15 dias)" value={1} icon={Clock} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Baixos (>15 dias)" value={1} icon={Clock} color="text-stone-600" bg="bg-stone-100" />
              </Grid>
              <SectionCard title="Prazos processuais">
                <Table
                  headers={['Processo', 'Descrição', 'Data', 'Dias restantes', 'Criticidade']}
                  rows={prazos.map((p) => [
                    <span className="font-mono text-[12px] text-[#0c0a09]">{p.processo}</span>,
                    <span className="text-[14px] text-[#292524] font-medium">{p.descricao}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{p.data}</span>,
                    <span className={`text-[14px] font-semibold ${p.dias <= 3 ? 'text-red-600' : p.dias <= 7 ? 'text-amber-600' : 'text-[#0c0a09]'}`}>{p.dias} dias</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.criticidade === 'Crítico' ? 'bg-red-50 text-red-700' : p.criticidade === 'Alto' ? 'bg-amber-50 text-amber-700' : p.criticidade === 'Médio' ? 'bg-blue-50 text-blue-700' : 'bg-stone-100 text-stone-600'}`}>{p.criticidade}</span>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'partes') {
          return (
            <SectionCard title="Partes envolvidas">
              <Table
                headers={['Processo', 'Parte', 'Tipo', 'Advogado']}
                rows={partes.map((p, i) => [
                  <span className="text-[13px] text-[#292524] font-medium">{p.processo}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{p.parte}</span>,
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.tipo === 'Autor' || p.tipo === 'Reclamante' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{p.tipo}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{p.advogado}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <div className="flex flex-col gap-6">
            <Grid cols={3}>
              <StatCard label="Custas pagas (mês)" value="R$ 3.250" icon={Wallet} color="text-emerald-600" bg="bg-emerald-50" />
              <StatCard label="Custas pendentes" value="R$ 3.500" icon={Clock} color="text-amber-600" bg="bg-amber-50" />
              <StatCard label="Total (mês)" value="R$ 6.750" icon={Wallet} color="text-violet-600" bg="bg-violet-50" />
            </Grid>
            <SectionCard title="Custas processuais">
              <Table
                headers={['Processo', 'Descrição', 'Valor', 'Data', 'Status']}
                rows={custas.map((c) => [
                  <span className="font-mono text-[12px] text-[#0c0a09]">{c.processo}</span>,
                  <span className="text-[14px] text-[#292524] font-medium">{c.descricao}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{c.valor}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{c.data}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${c.status === 'Pago' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{c.status}</span>,
                ])}
              />
            </SectionCard>
          </div>
        );
      }}
    </TabbedPage>
  );
}
