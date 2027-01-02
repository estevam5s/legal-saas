'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, FolderArchive, FileText, Upload, Search, Download, Share2, History, Lock, Scan, Tag, MoreHorizontal, Eye } from 'lucide-react';

const pastas = [
  { nome: 'Processos Cíveis', arquivos: 342, tamanho: '2.4 GB', cor: 'bg-blue-50 text-blue-600' },
  { nome: 'Processos Trabalhistas', arquivos: 218, tamanho: '1.8 GB', cor: 'bg-emerald-50 text-emerald-600' },
  { nome: 'Contratos & Procurações', arquivos: 156, tamanho: '980 MB', cor: 'bg-violet-50 text-violet-600' },
  { nome: 'Licitações', arquivos: 89, tamanho: '1.2 GB', cor: 'bg-amber-50 text-amber-600' },
  { nome: 'Documentos LGPD', arquivos: 64, tamanho: '420 MB', cor: 'bg-stone-100 text-stone-600' },
  { nome: 'Financeiro', arquivos: 128, tamanho: '760 MB', cor: 'bg-red-50 text-red-600' },
];

const arquivos = [
  { nome: 'Petição Inicial — Silva vs. Banco XYZ.pdf', pasta: 'Processos Cíveis', tamanho: '2.4 MB', modificado: '10/03/2026', versao: 'v3', compartilhado: true },
  { nome: 'Contrato de Honorários — Alvorada.docx', pasta: 'Contratos', tamanho: '180 KB', modificado: '08/03/2026', versao: 'v1', compartilhado: false },
  { nome: 'Laudo Pericial — Tech Solutions.pdf', pasta: 'Processos Cíveis', tamanho: '5.1 MB', modificado: '05/03/2026', versao: 'v2', compartilhado: true },
  { nome: 'Edital Pregão 045/2026.pdf', pasta: 'Licitações', tamanho: '1.2 MB', modificado: '11/03/2026', versao: 'v1', compartilhado: false },
  { nome: 'Política de Privacidade v2.pdf', pasta: 'Documentos LGPD', tamanho: '340 KB', modificado: '01/03/2026', versao: 'v2', compartilhado: true },
];

const versionamento = [
  { doc: 'Petição Inicial — Silva', versao: 'v3', autor: 'Ricardo Vieira', data: '10/03/2026 14:20', alteracao: 'Adicionada jurisprudência' },
  { doc: 'Petição Inicial — Silva', versao: 'v2', autor: 'Carolina Mendonça', data: '08/03/2026 10:15', alteracao: 'Revisão de cláusulas' },
  { doc: 'Petição Inicial — Silva', versao: 'v1', autor: 'Felipe Costa', data: '05/03/2026 09:00', alteracao: 'Versão inicial' },
];

const auditoria = [
  { acao: 'Download', doc: 'Petição Inicial — Silva.pdf', usuario: 'Ricardo Vieira', ip: '189.45.x.x', data: '10/03/2026 14:25' },
  { acao: 'Upload', doc: 'Laudo Pericial — Tech.pdf', usuario: 'Felipe Costa', ip: '200.18.x.x', data: '05/03/2026 11:00' },
  { acao: 'Compartilhamento', doc: 'Política de Privacidade v2.pdf', usuario: 'Ana Ribeiro', ip: '201.33.x.x', data: '01/03/2026 16:30' },
  { acao: 'Exclusão', doc: 'Rascunho — Distrato.docx', usuario: 'Bruno Almeida', ip: '187.22.x.x', data: '28/02/2026 09:45' },
];

export default function DocumentosPage() {
  const [active, setActive] = useState('pastas');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(50), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Documentos"
      description="Pastas, arquivos, OCR, versionamento e auditoria"
      actions={<button className="btn-primary text-[14px]"><Upload className="w-4 h-4" /> Upload</button>}
      tabs={[
        { id: 'pastas', label: 'Pastas', icon: FolderArchive },
        { id: 'arquivos', label: 'Arquivos', icon: FileText },
        { id: 'versionamento', label: 'Versionamento', icon: History },
        { id: 'auditoria', label: 'Auditoria', icon: Lock },
      ]}
    >
      {(tab) => {
        if (tab === 'pastas') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Total arquivos" value={997} icon={FileText} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Armazenamento" value="7.6 GB" icon={FolderArchive} color="text-violet-600" bg="bg-violet-50" />
                <StatCard label="Compartilhados" value={142} icon={Share2} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="OCR processados" value={89} icon={Scan} color="text-amber-600" bg="bg-amber-50" />
              </Grid>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {pastas.map((p) => (
                  <div key={p.nome} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl ${p.cor} flex items-center justify-center mb-3`}><FolderArchive className="w-5 h-5" /></div>
                    <h4 className="text-[13px] font-semibold text-[#0c0a09] truncate">{p.nome}</h4>
                    <p className="text-[11px] text-[#777169] mt-1">{p.arquivos} arquivos · {p.tamanho}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (tab === 'arquivos') {
          return (
            <SectionCard title="Arquivos recentes" action={<div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f5f5f5] border border-[#e7e5e4]"><Search className="w-3.5 h-3.5 text-[#a8a29e]" /><input placeholder="Buscar..." className="text-[13px] outline-none w-40 bg-transparent" /></div>}>
              <Table
                headers={['Nome', 'Pasta', 'Tamanho', 'Versão', 'Modificado', '']}
                rows={arquivos.map((a) => [
                  <div className="flex items-center gap-2.5"><FileText className="w-4 h-4 text-[#777169] shrink-0" /><span className="text-[13px] font-medium text-[#0c0a09] truncate">{a.nome}</span>{a.compartilhado && <Share2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />}</div>,
                  <span className="text-[13px] text-[#4e4e4e]">{a.pasta}</span>,
                  <span className="text-[13px] text-[#777169]">{a.tamanho}</span>,
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#f0efed] text-[#4e4e4e]">{a.versao}</span>,
                  <span className="text-[13px] text-[#777169]">{a.modificado}</span>,
                  <div className="flex gap-1"><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><Download className="w-4 h-4" /></button><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><MoreHorizontal className="w-4 h-4" /></button></div>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'versionamento') {
          return (
            <SectionCard title="Histórico de versões — Petição Inicial — Silva">
              <div className="p-6 flex flex-col gap-4">
                {versionamento.map((v, i) => (
                  <div key={i} data-row className="flex gap-4 p-3 rounded-lg hover:bg-[#f5f5f5] transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-[#f0efed] flex items-center justify-center shrink-0"><History className="w-5 h-5 text-[#292524]" /></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[14px] font-semibold text-[#0c0a09]">{v.versao} — {v.alteracao}</h4>
                        <span className="text-[11px] text-[#a8a29e]">{v.data}</span>
                      </div>
                      <p className="text-[13px] text-[#777169] mt-0.5">por {v.autor}</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Restaurar</button>
                  </div>
                ))}
              </div>
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Auditoria de documentos">
            <Table
              headers={['Ação', 'Documento', 'Usuário', 'IP', 'Data']}
              rows={auditoria.map((a, i) => [
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${a.acao === 'Exclusão' ? 'bg-red-50 text-red-700' : a.acao === 'Upload' ? 'bg-emerald-50 text-emerald-700' : a.acao === 'Download' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{a.acao}</span>,
                <span className="text-[13px] font-medium text-[#292524]">{a.doc}</span>,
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
