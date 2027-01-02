'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { ShieldCheck, AlertTriangle, FileCheck, Users, Activity, Database, Cookie, Lock, Plus, CheckCircle2, XCircle } from 'lucide-react';

const inventario = [
  { dado: 'Dados cadastrais de clientes', origem: 'Formulário de cadastro', base: 'Contrato', titulares: 89, retencao: '5 anos' },
  { dado: 'Documentos pessoais (CPF, RG)', origem: 'Upload de documentos', base: 'Contrato', titulares: 89, retencao: 'Permanente' },
  { dado: 'Dados de pagamento', origem: 'Gateway de pagamento', base: 'Contrato', titulares: 89, retencao: '5 anos' },
  { dado: 'Histórico processual', origem: 'Sistema', base: 'Legítimo interesse', titulares: 89, retencao: 'Permanente' },
  { dado: 'Cookies de navegação', origem: 'Website', base: 'Consentimento', titulares: 0, retencao: '12 meses' },
];

const consentimentos = [
  { titular: 'Maria Silva', tipo: 'Marketing por e-mail', status: 'Concedido', data: '10/01/2026' },
  { titular: 'João Pereira', tipo: 'Compartilhamento com parceiros', status: 'Negado', data: '15/01/2026' },
  { titular: 'Construtora Alvorada', tipo: 'Newsletter', status: 'Concedido', data: '05/02/2026' },
  { titular: 'Tech Solutions', tipo: 'Marketing por e-mail', status: 'Concedido', data: '20/02/2026' },
];

const solicitacoes = [
  { titular: 'Maria Silva', tipo: 'Acesso aos dados', status: 'Em andamento', prazo: '5 dias restantes', data: '10/03/2026' },
  { titular: 'João Pereira', tipo: 'Retificação', status: 'Concluído', prazo: 'Atendido', data: '05/03/2026' },
  { titular: 'Tech Solutions Ltda.', tipo: 'Portabilidade', status: 'Pendente', prazo: '12 dias restantes', data: '08/03/2026' },
  { titular: 'Ana Carolina Souza', tipo: 'Eliminação', status: 'Em andamento', prazo: '8 dias restantes', data: '07/03/2026' },
];

const incidentes = [
  { titulo: 'Acesso não autorizado detectado', severidade: 'Alta', data: '01/03/2026', status: 'Resolvido', notificado: 'ANPD' },
  { titulo: 'E-mail enviado a destinatário errado', severidade: 'Média', data: '15/02/2026', status: 'Resolvido', notificado: 'Não' },
  { titulo: 'Tentativa de login suspeita bloqueada', severidade: 'Baixa', data: '20/02/2026', status: 'Resolvido', notificado: 'Não' },
];

const operadores = [
  { nome: 'Ricardo Vieira', papel: 'Controlador', acesso: 'Total', status: 'Ativo' },
  { nome: 'Carolina Mendonça', papel: 'Operadora', acesso: 'Clientes & Processos', status: 'Ativo' },
  { nome: 'Felipe Costa', papel: 'Operadora', acesso: 'Documentos', status: 'Ativo' },
  { nome: 'Ana Ribeiro', papel: 'Operadora', acesso: 'LGPD', status: 'Ativo' },
  { nome: 'Bruno Almeida', papel: 'Operadora', acesso: 'Financeiro', status: 'Inativo' },
];

const basesLegais = [
  { base: 'Consentimento', descricao: 'Titular deu consentimento específico', uso: 'Marketing, cookies' },
  { base: 'Contrato', descricao: 'Necessário para execução de contrato', uso: 'Dados cadastrais, pagamento' },
  { base: 'Legítimo interesse', descricao: 'Interesse legítimo do controlador', uso: 'Histórico processual' },
  { base: 'Cumprimento legal', descricao: 'Obrigação legal ou regulatória', uso: 'Documentos fiscais' },
];

export default function LGPDPage() {
  const [active, setActive] = useState('dashboard');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(60), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Conformidade LGPD"
      description="Inventário, consentimentos, titulares, incidentes e relatórios"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Nova solicitação</button>}
      tabs={[
        { id: 'dashboard', label: 'Dashboard', icon: ShieldCheck },
        { id: 'inventario', label: 'Inventário', icon: Database },
        { id: 'bases', label: 'Bases Legais', icon: FileCheck },
        { id: 'consentimentos', label: 'Consentimentos', icon: CheckCircle2 },
        { id: 'solicitacoes', label: 'Solicitações', icon: Activity },
        { id: 'incidentes', label: 'Incidentes', icon: AlertTriangle },
        { id: 'operadores', label: 'Operadores', icon: Users },
      ]}
    >
      {(tab) => {
        if (tab === 'dashboard') {
          return (
            <div className="flex flex-col gap-6">
              <SectionCard>
                <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="#f0efed" strokeWidth="6" /><circle cx="40" cy="40" r="34" fill="none" stroke="#16a34a" strokeWidth="6" strokeDasharray="213.6" strokeDashoffset="4.3" strokeLinecap="round" /></svg>
                      <div className="absolute inset-0 flex items-center justify-center text-[20px] font-semibold text-[#0c0a09]">98%</div>
                    </div>
                    <div><h3 className="text-[16px] font-semibold text-[#0c0a09]">Índice de conformidade</h3><p className="text-[13px] text-[#777169] mt-0.5">Excelente — 2 ações pendentes</p></div>
                  </div>
                  <div className="flex gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700"><ShieldCheck className="w-3 h-3" />Conforme</span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-700"><AlertTriangle className="w-3 h-3" />2 pendências</span>
                  </div>
                </div>
              </SectionCard>
              <Grid cols={4}>
                <StatCard label="Titulares" value={1248} icon={Users} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Consentimentos ativos" value={1102} icon={FileCheck} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Solicitações pendentes" value={3} icon={Activity} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Incidentes (30d)" value={1} icon={AlertTriangle} color="text-red-600" bg="bg-red-50" />
              </Grid>
            </div>
          );
        }
        if (tab === 'inventario') {
          return (
            <SectionCard title="Inventário de dados">
              <Table
                headers={['Dado', 'Origem', 'Base legal', 'Titulares', 'Retenção']}
                rows={inventario.map((d) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{d.dado}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{d.origem}</span>,
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700">{d.base}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{d.titulares}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{d.retencao}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'bases') {
          return (
            <div className="grid md:grid-cols-2 gap-4">
              {basesLegais.map((b) => (
                <div key={b.base} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center mb-3"><FileCheck className="w-5 h-5 text-[#292524]" /></div>
                  <h3 className="text-[15px] font-semibold text-[#0c0a09] mb-1">{b.base}</h3>
                  <p className="text-[13px] text-[#777169] mb-3">{b.descricao}</p>
                  <span className="text-[12px] text-[#4e4e4e]">Uso: <span className="font-semibold text-[#0c0a09]">{b.uso}</span></span>
                </div>
              ))}
            </div>
          );
        }
        if (tab === 'consentimentos') {
          return (
            <SectionCard title="Consentimentos">
              <Table
                headers={['Titular', 'Tipo', 'Status', 'Data']}
                rows={consentimentos.map((c) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{c.titular}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{c.tipo}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${c.status === 'Concedido' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{c.status}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{c.data}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'solicitacoes') {
          return (
            <SectionCard title="Solicitações dos titulares">
              <Table
                headers={['Titular', 'Tipo', 'Status', 'Prazo', 'Data']}
                rows={solicitacoes.map((s) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{s.titular}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{s.tipo}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${s.status === 'Concluído' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{s.status}</span>,
                  <span className="text-[13px] text-[#777169]">{s.prazo}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{s.data}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'incidentes') {
          return (
            <SectionCard title="Incidentes de segurança">
              <Table
                headers={['Incidente', 'Severidade', 'Data', 'Status', 'Notificado ANPD']}
                rows={incidentes.map((inc) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{inc.titulo}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${inc.severidade === 'Alta' ? 'bg-red-50 text-red-700' : inc.severidade === 'Média' ? 'bg-amber-50 text-amber-700' : 'bg-stone-100 text-stone-600'}`}>{inc.severidade}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{inc.data}</span>,
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700">{inc.status}</span>,
                  <span className={`text-[13px] ${inc.notificado === 'ANPD' ? 'text-blue-600 font-semibold' : 'text-[#a8a29e]'}`}>{inc.notificado}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Operadores e controladores">
            <Table
              headers={['Nome', 'Papel', 'Acesso', 'Status']}
              rows={operadores.map((o) => [
                <span className="text-[14px] font-semibold text-[#0c0a09]">{o.nome}</span>,
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${o.papel === 'Controlador' ? 'bg-violet-50 text-violet-700' : 'bg-blue-50 text-blue-700'}`}>{o.papel}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{o.acesso}</span>,
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${o.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{o.status}</span>,
              ])}
            />
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
