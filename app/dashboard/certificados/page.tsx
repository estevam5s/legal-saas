'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { ShieldCheck, Download, Eye, CheckCircle2, AlertCircle, FileSignature, Plus, KeyRound, History, Search } from 'lucide-react';

const certificados = [
  { titular: 'Ricardo Vieira', emissor: 'AC Serpro', validade: '15/12/2026', tipo: 'e-CPF A1', status: 'Válido' },
  { titular: 'Carolina Mendonça', emissor: 'AC Certisign', validade: '20/08/2026', tipo: 'e-CPF A3', status: 'Válido' },
  { titular: 'Escritório Vieira & Associados', emissor: 'AC Serpro', validade: '10/03/2026', tipo: 'e-CNPJ A1', status: 'Vencido' },
  { titular: 'Felipe Costa', emissor: 'AC Valid', validade: '30/11/2026', tipo: 'e-CPF A1', status: 'Válido' },
];

const validacoes = [
  { doc: 'Contrato — Silva', hash: 'a3f8...d2c9', validador: 'Ricardo Vieira', resultado: 'Válido', data: '10/03/2026 09:15' },
  { doc: 'Procuração — Alvorada', hash: 'b7e2...91fa', validador: 'Carolina Mendonça', resultado: 'Válido', data: '08/03/2026 14:20' },
  { doc: 'Acordo — Tech Solutions', hash: 'c1d9...4a8e', validador: 'Sistema', resultado: 'Em verificação', data: '09/03/2026 11:30' },
  { doc: 'Contrato — Ferreira', hash: 'd4c3...7b21', validador: 'Ricardo Vieira', resultado: 'Válido', data: '05/03/2026 16:45' },
];

const auditoria = [
  { acao: 'Certificado utilizado', detalhe: 'e-CPF A1 — Ricardo Vieira', ip: '189.45.x.x', data: '10/03/2026 09:15' },
  { acao: 'Validação realizada', detalhe: 'Contrato — Silva', ip: '189.45.x.x', data: '10/03/2026 09:16' },
  { acao: 'Certificado renovado', detalhe: 'e-CPF A1 — Felipe Costa', ip: '200.18.x.x', data: '05/03/2026 10:00' },
  { acao: 'Tentativa de uso inválido', detalhe: 'Certificado vencido — Escritório', ip: '201.33.x.x', data: '03/03/2026 08:30' },
];

export default function CertificadosPage() {
  const [active, setActive] = useState('certificados');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(60), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Certificados Digitais"
      description="Gestão de certificados, validação e auditoria"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Novo certificado</button>}
      tabs={[
        { id: 'certificados', label: 'Certificados', icon: KeyRound },
        { id: 'validacao', label: 'Validação', icon: ShieldCheck },
        { id: 'auditoria', label: 'Auditoria', icon: History },
      ]}
    >
      {(tab) => {
        if (tab === 'certificados') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Válidos" value={3} icon={CheckCircle2} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Vencidos" value={1} icon={AlertCircle} color="text-red-600" bg="bg-red-50" />
                <StatCard label="A1" value={2} icon={KeyRound} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="A3" value={1} icon={KeyRound} color="text-violet-600" bg="bg-violet-50" />
              </Grid>
              <SectionCard title="Certificados cadastrados">
                <Table
                  headers={['Titular', 'Emissor', 'Tipo', 'Validade', 'Status', '']}
                  rows={certificados.map((c) => [
                    <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-[#f0efed] flex items-center justify-center"><KeyRound className="w-4 h-4 text-[#292524]" /></div><span className="text-[14px] font-semibold text-[#0c0a09]">{c.titular}</span></div>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.emissor}</span>,
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700">{c.tipo}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{c.validade}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${c.status === 'Válido' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{c.status}</span>,
                    <div className="flex gap-1"><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><Eye className="w-4 h-4" /></button><button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><Download className="w-4 h-4" /></button></div>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'validacao') {
          return (
            <SectionCard title="Validação de assinaturas">
              <Table
                headers={['Documento', 'Hash', 'Validador', 'Resultado', 'Data']}
                rows={validacoes.map((v) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{v.doc}</span>,
                  <span className="font-mono text-[12px] text-[#a8a29e]">{v.hash}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{v.validador}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${v.resultado === 'Válido' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{v.resultado}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{v.data}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Auditoria de certificados">
            <Table
              headers={['Ação', 'Detalhe', 'IP', 'Data']}
              rows={auditoria.map((a, i) => [
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${a.acao.includes('inválido') ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>{a.acao}</span>,
                <span className="text-[13px] text-[#292524] font-medium">{a.detalhe}</span>,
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
