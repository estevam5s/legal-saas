'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, Grid, StatCard, SectionCard, Table } from '@/components/dashboard/tabs';
import { Plus, Users, Shield, Lock, KeyRound, MoreHorizontal, Mail, Briefcase, CheckCircle2 } from 'lucide-react';

const equipe = [
  { nome: 'Ricardo Vieira', cargo: 'Sócio Fundador', email: 'ricardo@vieira.adv.br', processos: 48, status: 'Ativo', avatar: 'RV', tipo: 'Advogado' },
  { nome: 'Carolina Mendonça', cargo: 'Advogada Sênior', email: 'carolina@vieira.adv.br', processos: 36, status: 'Ativo', avatar: 'CM', tipo: 'Advogado' },
  { nome: 'Felipe Costa', cargo: 'Advogado Pleno', email: 'felipe@vieira.adv.br', processos: 28, status: 'Ativo', avatar: 'FC', tipo: 'Advogado' },
  { nome: 'Ana Ribeiro', cargo: 'Advogada Júnior', email: 'ana@vieira.adv.br', processos: 18, status: 'Ativo', avatar: 'AR', tipo: 'Advogado' },
  { nome: 'Bruno Almeida', cargo: 'Estagiário', email: 'bruno@vieira.adv.br', processos: 12, status: 'Ativo', avatar: 'BA', tipo: 'Estagiário' },
  { nome: 'Juliana Pereira', cargo: 'Parceira Jurídica', email: 'juliana@vieira.adv.br', processos: 22, status: 'Inativo', avatar: 'JP', tipo: 'Funcionário' },
];

const permissoes = [
  { papel: 'Sócio', usuarios: 1, permissoes: 'Acesso total', cor: 'bg-violet-50 text-violet-700' },
  { papel: 'Advogado Sênior', usuarios: 1, permissoes: 'Processos, Clientes, Financeiro', cor: 'bg-blue-50 text-blue-700' },
  { papel: 'Advogado Pleno', usuarios: 1, permissoes: 'Processos, Clientes', cor: 'bg-emerald-50 text-emerald-700' },
  { papel: 'Advogado Júnior', usuarios: 1, permissoes: 'Processos (leitura)', cor: 'bg-amber-50 text-amber-700' },
  { papel: 'Estagiário', usuarios: 1, permissoes: 'Documentos, Tarefas', cor: 'bg-stone-100 text-stone-600' },
];

const acessos = [
  { usuario: 'Ricardo Vieira', recurso: 'Financeiro — Relatórios', acao: 'Visualizou', data: '10/03/2026 14:20', ip: '189.45.x.x' },
  { usuario: 'Carolina Mendonça', recurso: 'Processo #0012587', acao: 'Editou', data: '10/03/2026 09:15', ip: '201.33.x.x' },
  { usuario: 'Felipe Costa', recurso: 'Documentos — Upload', acao: 'Criou', data: '09/03/2026 16:30', ip: '200.18.x.x' },
  { usuario: 'Ana Ribeiro', recurso: 'LGPD — Solicitação', acao: 'Visualizou', data: '08/03/2026 11:00', ip: '187.22.x.x' },
  { usuario: 'Bruno Almeida', recurso: 'Tarefa — Concluiu', acao: 'Editou', data: '07/03/2026 15:45', ip: '189.45.x.x' },
];

export default function EquipePage() {
  const [active, setActive] = useState('membros');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(60), easing: 'easeOutCubic' });
    anime({ targets: '[data-row]', opacity: [0, 1], translateY: [12, 0], duration: 400, delay: anime.stagger(40), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Equipe"
      description="Membros, papéis, permissões e controle de acesso"
      actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Convidar membro</button>}
      tabs={[
        { id: 'membros', label: 'Membros', icon: Users },
        { id: 'permissoes', label: 'Papéis & Permissões', icon: Shield },
        { id: 'acesso', label: 'Controle de Acesso', icon: Lock },
      ]}
    >
      {(tab) => {
        if (tab === 'membros') {
          return (
            <div className="flex flex-col gap-6">
              <Grid cols={4}>
                <StatCard label="Total membros" value={6} icon={Users} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Advogados" value={4} icon={Briefcase} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard label="Estagiários" value={1} icon={Users} color="text-amber-600" bg="bg-amber-50" />
                <StatCard label="Ativos" value={5} icon={CheckCircle2} color="text-violet-600" bg="bg-violet-50" />
              </Grid>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {equipe.map((m) => (
                  <div key={m.nome} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#57534e] to-[#292524] flex items-center justify-center text-[14px] font-semibold text-white">{m.avatar}</div>
                        <div><h3 className="text-[14px] font-semibold text-[#0c0a09]">{m.nome}</h3><p className="text-[12px] text-[#777169]">{m.cargo}</p></div>
                      </div>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#777169] hover:bg-[#f0efed]"><MoreHorizontal className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-[#4e4e4e] mb-4"><Mail className="w-3.5 h-3.5 text-[#a8a29e]" />{m.email}</div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#f0efed]">
                      <div><div className="text-[18px] font-semibold text-[#0c0a09] leading-none">{m.processos}</div><div className="text-[11px] text-[#777169] mt-1">processos ativos</div></div>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${m.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}><span className={`w-1.5 h-1.5 rounded-full ${m.status === 'Ativo' ? 'bg-emerald-500' : 'bg-stone-400'}`} />{m.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (tab === 'permissoes') {
          return (
            <SectionCard title="Papéis e permissões">
              <Table
                headers={['Papel', 'Usuários', 'Permissões', '']}
                rows={permissoes.map((p) => [
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${p.cor}`}>{p.papel}</span>,
                  <span className="text-[14px] font-semibold text-[#0c0a09]">{p.usuarios}</span>,
                  <span className="text-[13px] text-[#4e4e4e]">{p.permissoes}</span>,
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Editar</button>,
                ])}
              />
            </SectionCard>
          );
        }
        return (
          <SectionCard title="Controle de acesso — Logs">
            <Table
              headers={['Usuário', 'Recurso', 'Ação', 'Data', 'IP']}
              rows={acessos.map((a, i) => [
                <span className="text-[14px] font-semibold text-[#0c0a09]">{a.usuario}</span>,
                <span className="text-[13px] text-[#292524] font-medium">{a.recurso}</span>,
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${a.acao === 'Editou' ? 'bg-amber-50 text-amber-700' : a.acao === 'Criou' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>{a.acao}</span>,
                <span className="text-[13px] text-[#4e4e4e]">{a.data}</span>,
                <span className="font-mono text-[12px] text-[#a8a29e]">{a.ip}</span>,
              ])}
            />
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
