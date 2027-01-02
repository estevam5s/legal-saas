'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table, EmptyState } from '@/components/dashboard/tabs';
import { Plus, Building2, User, TrendingUp, Users, Search, MoreHorizontal, Mail, Phone, Briefcase, Target, ArrowUpRight } from 'lucide-react';

const empresas = [
  { nome: 'Construtora Alvorada S.A.', cnpj: '12.345.678/0001-90', contato: 'Carlos Mendes', processos: 8, status: 'Ativo' },
  { nome: 'Tech Solutions Ltda.', cnpj: '98.765.432/0001-10', contato: 'Ana Paula', processos: 4, status: 'Ativo' },
  { nome: 'Indústria Ferreira S.A.', cnpj: '45.678.901/0001-23', contato: 'Roberto Ferreira', processos: 6, status: 'Ativo' },
  { nome: 'Comércio & Cia Ltda.', cnpj: '23.456.789/0001-45', contato: 'Marcos Lima', processos: 3, status: 'Ativo' },
  { nome: 'Distribuidora Norte S.A.', cnpj: '34.567.890/0001-56', contato: 'Patrícia Souza', processos: 2, status: 'Inativo' },
];

const pessoasFisicas = [
  { nome: 'Maria Silva', cpf: '123.456.789-00', email: 'maria.silva@email.com', processos: 2, status: 'Ativo' },
  { nome: 'João Pereira', cpf: '987.654.321-00', email: 'joao.pereira@email.com', processos: 1, status: 'Ativo' },
  { nome: 'Ricardo Mendes', cpf: '456.789.123-00', email: 'r.mendes@email.com', processos: 1, status: 'Ativo' },
  { nome: 'Ana Carolina Souza', cpf: '789.123.456-00', email: 'ana.souza@email.com', processos: 1, status: 'Ativo' },
];

const leads = [
  { nome: 'Empresa XYZ Ltda.', origem: 'Website', estagio: 'Primeiro contato', valor: 'R$ 15.000', prob: 20 },
  { nome: 'João Advocacia', origem: 'Indicação', estagio: 'Proposta enviada', valor: 'R$ 8.000', prob: 60 },
  { nome: 'Construtora Beta', origem: 'LinkedIn', estagio: 'Negociação', valor: 'R$ 24.000', prob: 80 },
  { nome: 'TechCorp Brasil', origem: 'Google Ads', estagio: 'Aguardando resposta', valor: 'R$ 12.000', prob: 40 },
];

const pipeline = [
  { estagio: 'Primeiro contato', count: 4, cor: 'bg-blue-100 text-blue-700' },
  { estagio: 'Proposta enviada', count: 3, cor: 'bg-amber-100 text-amber-700' },
  { estagio: 'Negociação', count: 2, cor: 'bg-violet-100 text-violet-700' },
  { estagio: 'Fechado', count: 5, cor: 'bg-emerald-100 text-emerald-700' },
];

export default function ClientesPage() {
  const [active, setActive] = useState('empresas');

  useEffect(() => {
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(50), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Clientes"
      description="Gestão completa de clientes, empresas e CRM"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Novo cliente</button>}
      tabs={[
        { id: 'empresas', label: 'Empresas', icon: Building2 },
        { id: 'pf', label: 'Pessoas Físicas', icon: User },
        { id: 'crm', label: 'CRM & Pipeline', icon: Target },
      ]}
    >
      {(tab) => {
        if (tab === 'empresas') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Empresas ativas" value={4} icon={Building2} color="text-blue-600" bg="bg-blue-50" trend="+1" />
                <StatCard label="Processos vinculados" value={23} icon={Briefcase} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Faturamento (mês)" value="R$ 64k" icon={TrendingUp} color="text-violet-600" bg="bg-violet-50" trend="+18%" />
                <StatCard label="Inadimplência" value="2%" icon={ArrowUpRight} color="text-amber-600" bg="bg-amber-50" />
              </Grid>
              <SectionCard title="Empresas cadastradas" action={<div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f5f5f5] border border-[#e7e5e4]"><Search className="w-3.5 h-3.5 text-[#a8a29e]" /><input placeholder="Buscar..." className="text-[13px] outline-none w-40 bg-transparent" /></div>}>
                <Table
                  headers={['Empresa', 'CNPJ', 'Contato', 'Processos', 'Status', '']}
                  rows={empresas.map((e) => [
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{e.nome}</span>,
                    <span className="text-[13px] text-[#4e4e4e] font-mono">{e.cnpj}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{e.contato}</span>,
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{e.processos}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${e.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{e.status}</span>,
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><MoreHorizontal className="w-4 h-4" /></button>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'pf') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Pessoas físicas" value={4} icon={User} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Processos vinculados" value={5} icon={Briefcase} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Novos (mês)" value={2} icon={TrendingUp} color="text-violet-600" bg="bg-violet-50" />
                <StatCard label="Satisfação" value="94%" icon={Users} color="text-amber-600" bg="bg-amber-50" />
              </Grid>
              <SectionCard title="Pessoas físicas">
                <Table
                  headers={['Nome', 'CPF', 'E-mail', 'Processos', 'Status', '']}
                  rows={pessoasFisicas.map((p) => [
                    <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-full bg-[#f0efed] flex items-center justify-center text-[11px] font-semibold text-[#292524]">{p.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}</div><span className="text-[14px] font-semibold text-[#0c0a09]">{p.nome}</span></div>,
                    <span className="text-[13px] text-[#4e4e4e] font-mono">{p.cpf}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{p.email}</span>,
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{p.processos}</span>,
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700">{p.status}</span>,
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><MoreHorizontal className="w-4 h-4" /></button>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        return (
          <div className="flex flex-col gap-6">
            <Grid cols={4}>
              {pipeline.map((p) => (
                <div key={p.estagio} className="bg-white rounded-2xl border border-[#e7e5e4] p-5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.cor}`}>{p.estagio}</span>
                  <div className="text-[28px] font-semibold text-[#0c0a09] mt-3">{p.count}</div>
                  <div className="text-[12px] text-[#777169] mt-1">leads no estágio</div>
                </div>
              ))}
            </Grid>
            <div className="grid lg:grid-cols-2 gap-4">
              <SectionCard title="Leads ativos">
                <Table
                  headers={['Lead', 'Origem', 'Estágio', 'Valor', 'Prob.']}
                  rows={leads.map((l) => [
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{l.nome}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{l.origem}</span>,
                    <span className="text-[13px] text-[#4e4e4e]">{l.estagio}</span>,
                    <span className="text-[14px] font-semibold text-[#0c0a09]">{l.valor}</span>,
                    <div className="flex items-center gap-2"><div className="w-16 h-1.5 rounded-full bg-[#f0efed] overflow-hidden"><div className="h-full bg-[#292524]" style={{ width: `${l.prob}%` }} /></div><span className="text-[12px] font-semibold text-[#0c0a09]">{l.prob}%</span></div>,
                  ])}
                />
              </SectionCard>
              <SectionCard title="Oportunidades">
                <div className="p-6 flex flex-col gap-3">
                  {leads.map((l) => (
                    <div key={l.nome} data-row className="flex items-center justify-between p-3 rounded-xl border border-[#f0efed] hover:shadow-sm transition-all">
                      <div>
                        <div className="text-[14px] font-semibold text-[#0c0a09]">{l.nome}</div>
                        <div className="text-[12px] text-[#777169]">{l.estagio} · {l.origem}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[14px] font-semibold text-emerald-600">{l.valor}</div>
                        <div className="text-[11px] text-[#777169]">{l.prob}% prob.</div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          </div>
        );
      }}
    </TabbedPage>
  );
}
