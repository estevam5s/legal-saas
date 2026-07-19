'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Download, FileText, CreditCard, AlertCircle, Clock } from 'lucide-react';

const transacoes = [
  { descricao: 'Honorários — Silva vs. Banco XYZ', categoria: 'Receita', valor: 12500, data: '10/03/2026', status: 'Recebido' },
  { descricao: 'Honorários — Construtora Alvorada', categoria: 'Receita', valor: 18000, data: '08/03/2026', status: 'Recebido' },
  { descricao: 'Custas processuais — TJSP', categoria: 'Despesa', valor: 1200, data: '07/03/2026', status: 'Pago' },
  { descricao: 'Honorários — Tech Solutions', categoria: 'Receita', valor: 8400, data: '05/03/2026', status: 'Recebido' },
  { descricao: 'Software & Assinaturas', categoria: 'Despesa', valor: 2400, data: '01/03/2026', status: 'Pago' },
  { descricao: 'Honorários — Indústria Ferreira', categoria: 'Receita', valor: 22000, data: '28/02/2026', status: 'Recebido' },
];

const honorarios = [
  { cliente: 'Maria Silva', processo: '0012587-92.2024', valor: 'R$ 12.500', contrato: 'Exitoso + Fixo', status: 'Recebido' },
  { cliente: 'Construtora Alvorada', processo: '0012588-45.2024', valor: 'R$ 18.000', contrato: 'Fixo mensal', status: 'Recebido' },
  { cliente: 'Tech Solutions', processo: '0012589-12.2024', valor: 'R$ 8.400', contrato: 'Exitoso', status: 'Pendente' },
  { cliente: 'Indústria Ferreira', processo: '0012591-34.2024', valor: 'R$ 22.000', contrato: 'Fixo + Exitoso', status: 'Recebido' },
];

const faturas = [
  { numero: '2024-089', cliente: 'Construtora Alvorada', valor: 'R$ 18.000', vencimento: '15/03/2026', status: 'Paga' },
  { numero: '2024-090', cliente: 'Tech Solutions', valor: 'R$ 8.400', vencimento: '20/03/2026', status: 'Pendente' },
  { numero: '2024-091', cliente: 'Comércio & Cia', valor: 'R$ 9.800', vencimento: '25/03/2026', status: 'Pendente' },
  { numero: '2024-088', cliente: 'Indústria Ferreira', valor: 'R$ 22.000', vencimento: '28/02/2026', status: 'Paga' },
];

const inadimplentes = [
  { cliente: 'Distribuidora Norte', valor: 'R$ 4.500', dias: 45, ultima: '24/01/2026' },
  { cliente: 'João Advocacia', valor: 'R$ 2.800', dias: 30, ultima: '09/02/2026' },
];

export default function FinanceiroPage() {
  const [active, setActive] = useState('transacoes');

  useEffect(() => {
    anime({ targets: '[data-bar]', translateY: [80, 0], opacity: [0, 1], duration: 700, delay: anime.stagger(50), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Financeiro"
      description="Receitas, despesas, honorários, faturas e inadimplência"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Nova transação</button>}
      tabs={[
        { id: 'transacoes', label: 'Transações', icon: Wallet },
        { id: 'honorarios', label: 'Honorários', icon: FileText },
        { id: 'faturas', label: 'Faturas', icon: CreditCard },
        { id: 'inadimplencia', label: 'Inadimplência', icon: AlertCircle },
      ]}
    >
      {(tab) => {
        if (tab === 'transacoes') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={3}>
                <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5">
                  <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><ArrowUpRight className="w-5 h-5 text-emerald-600" /></div><span className="text-[13px] text-[#777169]">Receitas (mês)</span></div>
                  <div className="text-[26px] font-semibold text-[#0c0a09]">R$ 84.200</div>
                  <div className="flex items-center gap-1 text-[12px] text-emerald-600 mt-1"><TrendingUp className="w-3 h-3" />+24% vs mês anterior</div>
                </div>
                <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5">
                  <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center"><ArrowDownRight className="w-5 h-5 text-red-600" /></div><span className="text-[13px] text-[#777169]">Despesas (mês)</span></div>
                  <div className="text-[26px] font-semibold text-[#0c0a09]">R$ 12.100</div>
                  <div className="flex items-center gap-1 text-[12px] text-red-600 mt-1"><TrendingDown className="w-3 h-3" />+8% vs mês anterior</div>
                </div>
                <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5">
                  <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 rounded-xl bg-[#292524] flex items-center justify-center"><Wallet className="w-5 h-5 text-white" /></div><span className="text-[13px] text-[#777169]">Saldo</span></div>
                  <div className="text-[26px] font-semibold text-[#0c0a09]">R$ 72.100</div>
                  <div className="flex items-center gap-1 text-[12px] text-emerald-600 mt-1"><TrendingUp className="w-3 h-3" />Margem de 85%</div>
                </div>
              </Grid>
              <SectionCard title="Fluxo de caixa — 12 meses">
                <div className="p-6 flex items-end gap-2 h-40">
                  {[
                    { r: 45, d: 20 }, { r: 55, d: 15 }, { r: 40, d: 25 }, { r: 60, d: 18 },
                    { r: 50, d: 22 }, { r: 70, d: 30 }, { r: 65, d: 25 }, { r: 75, d: 28 },
                    { r: 60, d: 20 }, { r: 80, d: 32 }, { r: 70, d: 24 }, { r: 90, d: 30 },
                  ].map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full flex items-end gap-0.5 h-32"><div data-bar className="flex-1 rounded-t-md bg-emerald-400" style={{ height: `${bar.r}%` }} /><div data-bar className="flex-1 rounded-t-md bg-red-400" style={{ height: `${bar.d}%` }} /></div>
                      <span className="text-[10px] text-[#a8a29e]">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
                    </div>
                  ))}
                </div>
              </SectionCard>
              <SectionCard title="Transações recentes">
                <Table
                  headers={['Descrição', 'Categoria', 'Data', 'Valor', 'Status']}
                  rows={transacoes.map((t) => [
                    <span className="text-[13px] font-medium text-[#0c0a09]">{t.descricao}</span>,
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${t.categoria === 'Receita' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{t.categoria}</span>,
                    <span className="text-[13px] text-[#777169]">{t.data}</span>,
                    <span className={`text-[14px] font-semibold ${t.categoria === 'Receita' ? 'text-emerald-600' : 'text-red-600'}`}>{t.categoria === 'Receita' ? '+' : '-'} R$ {t.valor.toLocaleString('pt-BR')}</span>,
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${t.status === 'Recebido' || t.status === 'Pago' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{t.status}</span>,
                  ])}
                />
              </SectionCard>
            </div>
          );
        }
        if (tab === 'honorarios') {
          return (
            <SectionCard title="Honorários">
              <Table
                headers={['Cliente', 'Processo', 'Valor', 'Contrato', 'Status']}
                rows={honorarios.map((h) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{h.cliente}</span>,
                  <span className="font-mono text-[12px] text-[#4e4e4e]">{h.processo}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{h.valor}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{h.contrato}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${h.status === 'Recebido' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{h.status}</span>,
                ])}
              />
            </SectionCard>
          );
        }
        if (tab === 'faturas') {
          return (
            <SectionCard title="Faturas">
              <Table
                headers={['Número', 'Cliente', 'Valor', 'Vencimento', 'Status', '']}
                rows={faturas.map((f) => [
                  <span className="font-mono text-[13px] font-semibold text-[#0c0a09]">#{f.numero}</span>,
                  <span className="text-[14px] font-medium text-[#292524]">{f.cliente}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{f.valor}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{f.vencimento}</span>,
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${f.status === 'Paga' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{f.status}</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5] flex items-center gap-1.5"><Download className="w-3.5 h-3.5" />PDF</button>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <div className="flex flex-col gap-6">
            <Grid cols={3}>
              <StatCard label="Inadimplentes" value={2} icon={AlertCircle} color="text-red-600" bg="bg-red-50" />
              <StatCard label="Valor em atraso" value="R$ 7.3k" icon={Wallet} color="text-amber-600" bg="bg-amber-50" />
              <StatCard label="Taxa inadimplência" value="2.4%" icon={TrendingDown} color="text-stone-600" bg="bg-stone-100" />
            </Grid>
            <SectionCard title="Clientes inadimplentes">
              <Table
                headers={['Cliente', 'Valor', 'Dias em atraso', 'Último pagamento', '']}
                rows={inadimplentes.map((i) => [
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{i.cliente}</span>,
                  <span className="text-[14px] font-semibold text-red-600">{i.valor}</span>,
                  <span className={`text-[14px] font-semibold ${i.dias > 30 ? 'text-red-600' : 'text-amber-600'}`}>{i.dias} dias</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{i.ultima}</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white bg-[#292524] hover:bg-[#0c0a09]">Cobrar</button>,
                ])}
              />
            </SectionCard>
          </div>
        );
      }}
    </TabbedPage>
  );
}
