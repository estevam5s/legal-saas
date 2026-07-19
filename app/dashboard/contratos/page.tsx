'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, FileText, CheckCircle2, Clock, Download, Eye, FileSignature } from 'lucide-react';

const contratos = [
  { titulo: 'Contrato de Honorários — Silva vs. Banco XYZ', cliente: 'Maria Silva', tipo: 'Honorários', valor: 'R$ 12.500', assinado: true, data: '10/03/2026' },
  { titulo: 'Contrato de Prestação — Alvorada', cliente: 'Construtora Alvorada', tipo: 'Prestação', valor: 'R$ 18.000', assinado: true, data: '08/03/2026' },
  { titulo: 'Contrato de Assessoria — Tech Solutions', cliente: 'Tech Solutions Ltda.', tipo: 'Assessoria', valor: 'R$ 8.400', assinado: false, data: '11/03/2026' },
  { titulo: 'Contrato de Honorários — Ferreira', cliente: 'Indústria Ferreira', tipo: 'Honorários', valor: 'R$ 22.000', assinado: true, data: '01/03/2026' },
];

const modelos = [
  { nome: 'Modelo — Honorários Cível', categoria: 'Cível', atualizado: '01/02/2026', usos: 48 },
  { nome: 'Modelo — Honorários Trabalhista', categoria: 'Trabalhista', atualizado: '15/01/2026', usos: 32 },
  { nome: 'Modelo — Prestação de Serviços', categoria: 'Geral', atualizado: '10/01/2026', usos: 27 },
  { nome: 'Modelo — Assessoria Empresarial', categoria: 'Empresarial', atualizado: '05/02/2026', usos: 18 },
  { nome: 'Modelo — Distrato', categoria: 'Geral', atualizado: '20/12/2025', usos: 12 },
];

const procuracoes = [
  { cliente: 'Maria Silva', processo: '0012587-92.2024', tipo: 'Ad judicia', validade: '10/03/2027', status: 'Válida' },
  { cliente: 'Construtora Alvorada', processo: '0012588-45.2024', tipo: 'Ad judicia', validade: '08/03/2027', status: 'Válida' },
  { cliente: 'Tech Solutions', processo: '0012589-12.2024', tipo: 'Extra judicia', validade: '01/03/2026', status: 'Vencida' },
  { cliente: 'Indústria Ferreira', processo: '0012591-34.2024', tipo: 'Ad judicia', validade: '01/03/2027', status: 'Válida' },
];

export default function ContratosPage() {
  const [active, setActive] = useState('contratos');

  useEffect(() => {
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(50), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Contratos"
      description="Contratos, modelos e procurações"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Novo contrato</button>}
      tabs={[
        { id: 'contratos', label: 'Contratos', icon: FileText },
        { id: 'modelos', label: 'Modelos', icon: FileText },
        { id: 'procuracoes', label: 'Procurações', icon: FileSignature },
      ]}
    >
      {(tab) => {
        if (tab === 'contratos') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Contratos ativos" value={4} icon={FileText} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Assinados" value={3} icon={CheckCircle2} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Pendentes" value={1} icon={Clock} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Valor total" value="R$ 60.9k" icon={FileText} color="text-violet-600" bg="bg-violet-50" />
              </Grid>
              <SectionCard title="Contratos">
                <Table
                  headers={['Título', 'Cliente', 'Tipo', 'Valor', 'Assinado', 'Data', '']}
                  rows={contratos.map((c) => [
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{c.titulo}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.cliente}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.tipo}</span>,
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{c.valor}</span>,
                    c.assinado ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700"><CheckCircle2 className="w-3 h-3" />Sim</span> : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-700"><Clock className="w-3 h-3" />Não</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.data}</span>,
                    <div className="flex gap-1"><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><Eye className="w-4 h-4" /></button><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><Download className="w-4 h-4" /></button></div>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'modelos') {
          return (
            <SectionCard title="Modelos de contratos">
              <Table
                headers={['Nome', 'Categoria', 'Atualizado', 'Usos', '']}
                rows={modelos.map((m) => [
                  <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-[#f0efed] flex items-center justify-center"><FileText className="w-4 h-4 text-[#292524]" /></div><span className="text-[14px] font-semibold text-[#0c0a09]">{m.nome}</span></div>,
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700">{m.categoria}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{m.atualizado}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{m.usos}x</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Usar modelo</button>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Procurações">
            <Table
              headers={['Cliente', 'Processo', 'Tipo', 'Validade', 'Status', '']}
              rows={procuracoes.map((p) => [
                <span className="text-[14px] font-semibold text-[#0c0a09]">{p.cliente}</span>,
                <span className="font-mono text-[12px] text-[#4e4e4e]">{p.processo}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{p.tipo}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{p.validade}</span>,
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.status === 'Válida' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{p.status}</span>,
                <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Ver</button>,
              ])}
            />
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
