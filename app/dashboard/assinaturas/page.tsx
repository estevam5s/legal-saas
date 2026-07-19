'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, FileSignature, Clock, CheckCircle2, XCircle, Eye, Download, Send, ShieldCheck, History, Search, FileText } from 'lucide-react';

const pendentes = [
  { doc: 'Contrato de Honorários — Silva', signatarios: 3, assinados: 1, criado: '10/03/2026', prazo: '17/03/2026' },
  { doc: 'Acordo — Tech Solutions', signatarios: 4, assinados: 1, criado: '08/03/2026', prazo: '15/03/2026' },
  { doc: 'Termo — Comércio & Cia', signatarios: 3, assinados: 0, criado: '11/03/2026', prazo: '18/03/2026' },
  { doc: 'Distrato — Ricardo Mendes', signatarios: 2, assinados: 1, criado: '07/03/2026', prazo: '14/03/2026' },
];

const concluidas = [
  { doc: 'Procuração — Alvorada', signatarios: 2, criado: '05/03/2026', concluido: '12/03/2026' },
  { doc: 'Contrato — Ferreira', signatarios: 2, criado: '01/03/2026', concluido: '08/03/2026' },
  { doc: 'Contrato — Maria Silva', signatarios: 2, criado: '25/02/2026', concluido: '02/03/2026' },
];

const fluxos = [
  { nome: 'Fluxo Padrão — Contratos', etapas: 3, ativos: 8, descricao: 'Cliente → Advogado → Sócio' },
  { nome: 'Fluxo Procuração', etapas: 2, ativos: 4, descricao: 'Cliente → Advogado' },
  { nome: 'Fluxo Acordo', etapas: 4, ativos: 2, descricao: 'Parte A → Parte B → Advogado → Juiz' },
];

const templates = [
  { nome: 'Template — Honorários', tipo: 'Contrato', usos: 48, atualizado: '01/02/2026' },
  { nome: 'Template — Procuração', tipo: 'Procuração', usos: 32, atualizado: '15/01/2026' },
  { nome: 'Template — Distrato', tipo: 'Distrato', usos: 12, atualizado: '20/12/2025' },
];

const auditoria = [
  { doc: 'Contrato — Silva', acao: 'Assinado', usuario: 'Maria Silva', ip: '189.45.x.x', data: '10/03/2026 09:15' },
  { doc: 'Procuração — Alvorada', acao: 'Assinado', usuario: 'Carlos Mendes', ip: '201.33.x.x', data: '08/03/2026 14:20' },
  { doc: 'Acordo — Tech Solutions', acao: 'Visualizado', usuario: 'Ana Paula', ip: '187.22.x.x', data: '09/03/2026 11:30' },
  { doc: 'Contrato — Ferreira', acao: 'Assinado', usuario: 'Roberto Ferreira', ip: '200.18.x.x', data: '05/03/2026 16:45' },
];

export default function AssinaturasPage() {
  const [active, setActive] = useState('pendentes');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(60), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Assinaturas Digitais"
      description="Fluxos, templates, auditoria e validação"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Novo documento</button>}
      tabs={[
        { id: 'pendentes', label: 'Pendentes', icon: Clock },
        { id: 'concluidas', label: 'Concluídas', icon: CheckCircle2 },
        { id: 'fluxos', label: 'Fluxos', icon: FileSignature },
        { id: 'templates', label: 'Templates', icon: FileText },
        { id: 'auditoria', label: 'Auditoria', icon: History },
      ]}
    >
      {(tab) => {
        if (tab === 'pendentes') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Aguardando" value={12} icon={Clock} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Vencidas" value={3} icon={XCircle} color="text-red-600" bg="bg-red-50" />
                <StatCard label="Concluídas (mês)" value={87} icon={CheckCircle2} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Total enviadas" value={1432} icon={FileSignature} color="text-blue-600" bg="bg-blue-50" />
              </Grid>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendentes.map((a) => (
                  <div key={a.doc} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center"><FileSignature className="w-5 h-5 text-[#292524]" /></div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-700">Pendente</span>
                    </div>
                    <h3 className="text-[14px] font-semibold text-[#0c0a09] mb-1">{a.doc}</h3>
                    <div className="flex items-center gap-3 text-[12px] text-[#777169] mb-4"><span>Criado: {a.criado}</span><span>·</span><span>Prazo: {a.prazo}</span></div>
                    <div className="mb-4">
                      <div className="flex justify-between text-[11px] text-[#777169] mb-1.5"><span>Assinaturas</span><span>{a.assinados}/{a.signatarios}</span></div>
                      <div className="h-1.5 rounded-full bg-[#f0efed] overflow-hidden"><div className="h-full bg-[#292524] rounded-full" style={{ width: `${(a.assinados / a.signatarios) * 100}%` }} /></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex-1 px-3 py-2 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5] flex items-center justify-center gap-1.5"><Eye className="w-3.5 h-3.5" />Ver</button>
                      <button className="flex-1 px-3 py-2 rounded-lg text-[12px] font-medium text-white bg-[#292524] hover:bg-[#0c0a09] flex items-center justify-center gap-1.5"><Send className="w-3.5 h-3.5" />Reenviar</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (tab === 'concluidas') {
          return (
            <SectionCard title="Assinaturas concluídas">
              <Table
                headers={['Documento', 'Signatários', 'Criado', 'Concluído', '']}
                rows={concluidas.map((c) => [
                  <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div><span className="text-[14px] font-semibold text-[#0c0a09]">{c.doc}</span></div>,
                  <span className="text-[13px] text-[#4e4e4e]">{c.signatarios} signatários</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{c.criado}</span>,
                  <span className="text-[13px] text-emerald-600 font-semibold">{c.concluido}</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5] flex items-center gap-1.5"><Download className="w-3.5 h-3.5" />Baixar</button>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'fluxos') {
          return (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fluxos.map((f) => (
                <div key={f.nome} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3"><FileSignature className="w-5 h-5 text-blue-600" /></div>
                  <h3 className="text-[15px] font-semibold text-[#0c0a09] mb-1">{f.nome}</h3>
                  <p className="text-[12px] text-[#777169] mb-3">{f.descricao}</p>
                  <div className="flex items-center justify-between text-[12px]"><span className="text-[#777169]">{f.etapas} etapas</span><span className="font-semibold text-[#0c0a09]">{f.ativos} ativos</span></div>
                </div>
              ))}
            </div>
          );
        }
        if (tab === 'templates') {
          return (
            <SectionCard title="Templates de assinatura">
              <Table
                headers={['Nome', 'Tipo', 'Usos', 'Atualizado', '']}
                rows={templates.map((t) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{t.nome}</span>,
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700">{t.tipo}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{t.usos}x</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{t.atualizado}</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Usar</button>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Auditoria de assinaturas">
            <Table
              headers={['Documento', 'Ação', 'Usuário', 'IP', 'Data']}
              rows={auditoria.map((a) => [
                <span className="text-[14px] font-semibold text-[#0c0a09]">{a.doc}</span>,
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${a.acao === 'Assinado' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>{a.acao}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{a.usuario}</span>,
                <span className="font-mono text-[12px] text-[#a8a29e]">{a.ip}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{a.data}</span>,
              ])}
            />
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
