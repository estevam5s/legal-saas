'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { TabbedPage, SectionCard, Grid, StatCard } from '@/components/dashboard/tabs';
import { User, Bell, Shield, CreditCard, Palette, Globe, Building2, KeyRound, Webhook, Plug, FileText, Lock, History, Check } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [active, setActive] = useState('perfil');

  useEffect(() => {
    anime({ targets: '[data-card]', opacity: [0, 1], translateY: [16, 0], duration: 500, delay: anime.stagger(50), easing: 'easeOutCubic' });
  }, [active]);

  return (
    <TabbedPage
      title="Configurações"
      description="Perfil, escritório, usuários, API, integrações e segurança"
      tabs={[
        { id: 'perfil', label: 'Perfil', icon: User },
        { id: 'escritorio', label: 'Escritório', icon: Building2 },
        { id: 'usuarios', label: 'Usuários', icon: User },
        { id: 'api', label: 'API', icon: KeyRound },
        { id: 'integracoes', label: 'Integrações', icon: Plug },
        { id: 'webhooks', label: 'Webhooks', icon: Webhook },
        { id: 'plano', label: 'Plano', icon: CreditCard },
        { id: 'seguranca', label: 'Segurança', icon: Shield },
        { id: 'logs', label: 'Logs', icon: History },
      ]}
    >
      {(tab) => {
        if (tab === 'perfil') {
          return (
            <SectionCard title="Perfil">
              <div className="p-6 flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#57534e] to-[#292524] flex items-center justify-center text-[20px] font-semibold text-white">RV</div>
                  <button className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Alterar foto</button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">Nome</label><input type="text" defaultValue="Ricardo Vieira" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                  <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">E-mail</label><input type="email" defaultValue="ricardo@vieira.adv.br" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                  <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">OAB</label><input type="text" defaultValue="OAB/SP 123.456" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                  <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">Telefone</label><input type="text" defaultValue="+55 11 99999-0000" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                </div>
                <button className="btn-primary text-[14px] self-start">Salvar alterações</button>
              </div>
            </SectionCard>
          );
        }
        if (tab === 'escritorio') {
          return (
            <SectionCard title="Dados do escritório">
              <div className="p-6 grid md:grid-cols-2 gap-4">
                <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">Razão social</label><input type="text" defaultValue="Vieira & Associados Advogados" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">CNPJ</label><input type="text" defaultValue="12.345.678/0001-90" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">Endereço</label><input type="text" defaultValue="Av. Paulista, 1000 — São Paulo, SP" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
                <div><label className="text-[13px] font-medium text-[#4e4e4e] block mb-1.5">Telefone</label><input type="text" defaultValue="+55 11 4000-0000" className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524]" /></div>
              </div>
            </SectionCard>
          );
        }
        if (tab === 'usuarios') {
          return (
            <SectionCard title="Usuários do sistema">
              <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {['Ricardo Vieira (Sócio)', 'Carolina Mendonça (Sênior)', 'Felipe Costa (Pleno)', 'Ana Ribeiro (Júnior)', 'Bruno Almeida (Estagiário)'].map((u) => (
                  <div key={u} data-card className="flex items-center gap-3 p-4 rounded-xl border border-[#e7e5e4]"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#57534e] to-[#292524] flex items-center justify-center text-[12px] font-semibold text-white">{u.split(' ').map(n => n[0]).slice(0, 2).join('')}</div><div><div className="text-[13px] font-semibold text-[#0c0a09]">{u}</div><div className="text-[11px] text-emerald-600">Ativo</div></div></div>
                ))}
              </div>
            </SectionCard>
          );
        }
        if (tab === 'api') {
          return (
            <SectionCard title="API Keys">
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#fafafa] border border-[#e7e5e4]">
                  <div><div className="text-[14px] font-semibold text-[#0c0a09]">Production key</div><div className="font-mono text-[12px] text-[#a8a29e] mt-1">lex_prod_a3f8...d2c9</div></div>
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Copiar</button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#fafafa] border border-[#e7e5e4]">
                  <div><div className="text-[14px] font-semibold text-[#0c0a09]">Test key</div><div className="font-mono text-[12px] text-[#a8a29e] mt-1">lex_test_b7e2...91fa</div></div>
                  <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Copiar</button>
                </div>
                <button className="btn-primary text-[14px] self-start">Gerar nova key</button>
              </div>
            </SectionCard>
          );
        }
        if (tab === 'integracoes') {
          return (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { nome: 'PJe — TJSP', desc: 'Sincronização de processos', status: 'Conectado' },
                { nome: 'ESAJ — TJSP', desc: 'Consulta de andamentos', status: 'Conectado' },
                { nome: 'ComprasNet', desc: 'Licitações eletrônicas', status: 'Conectado' },
                { nome: 'Slack', desc: 'Notificações no Slack', status: 'Desconectado' },
                { nome: 'Google Drive', desc: 'Backup de documentos', status: 'Conectado' },
                { nome: 'WhatsApp Business', desc: 'Comunicação com clientes', status: 'Desconectado' },
              ].map((i) => (
                <div key={i.nome} data-card className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3"><div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center"><Plug className="w-5 h-5 text-[#292524]" /></div><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${i.status === 'Conectado' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{i.status}</span></div>
                  <h3 className="text-[14px] font-semibold text-[#0c0a09]">{i.nome}</h3><p className="text-[12px] text-[#777169] mt-0.5">{i.desc}</p>
                  <button className={`mt-4 w-full px-3 py-2 rounded-lg text-[12px] font-medium ${i.status === 'Conectado' ? 'text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]' : 'text-white bg-[#292524]'}`}>{i.status === 'Conectado' ? 'Configurar' : 'Conectar'}</button>
                </div>
              ))}
            </div>
          );
        }
        if (tab === 'webhooks') {
          return (
            <SectionCard title="Webhooks">
              <div className="p-6 flex flex-col gap-4">
                {[
                  { evento: 'processo.criado', url: 'https://api.vieira.adv.br/webhooks/processo' },
                  { evento: 'assinatura.concluida', url: 'https://api.vieira.adv.br/webhooks/assinatura' },
                  { evento: 'prazo.proximo', url: 'https://api.vieira.adv.br/webhooks/prazo' },
                ].map((w) => (
                  <div key={w.evento} data-card className="flex items-center justify-between p-4 rounded-xl border border-[#e7e5e4]">
                    <div><div className="text-[14px] font-semibold text-[#0c0a09]">{w.evento}</div><div className="font-mono text-[12px] text-[#a8a29e] mt-1">{w.url}</div></div>
                    <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#4e4e4e] border border-[#e7e5e4] hover:bg-[#f5f5f5]">Editar</button>
                  </div>
                ))}
                <button className="btn-primary text-[14px] self-start">Adicionar webhook</button>
              </div>
            </SectionCard>
          );
        }
        if (tab === 'plano') {
          return (
            <SectionCard title="Plano & Faturamento">
              <div className="p-6">
                <div className="p-5 rounded-xl border-2 border-[#292524] bg-[#fafafa]">
                  <div className="flex items-center justify-between mb-2"><span className="text-[14px] font-semibold text-[#0c0a09]">Plano Professional</span><span className="text-[20px] font-semibold text-[#0c0a09]">R$ 279/mês</span></div>
                  <p className="text-[13px] text-[#777169] mb-4">15 usuários · Todos os módulos · Suporte 24/7</p>
                  <div className="flex gap-2"><button className="px-4 py-2 rounded-lg text-[13px] font-medium text-white bg-[#292524]">Alterar plano</button><button className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4e4e4e] border border-[#e7e5e4]">Ver faturas</button></div>
                </div>
              </div>
            </SectionCard>
          );
        }
        if (tab === 'seguranca') {
          return (
            <div className="flex flex-col gap-4">
              <SectionCard title="Autenticação em Dois Fatores (2FA)">
                <div className="p-6 flex items-center justify-between">
                  <div><div className="text-[14px] font-semibold text-[#0c0a09]">2FA via app autenticador</div><div className="text-[12px] text-[#777169] mt-0.5">Adicione uma camada extra de segurança</div></div>
                  <button className="px-4 py-2 rounded-lg text-[13px] font-medium text-white bg-[#292524]">Ativar</button>
                </div>
              </SectionCard>
              <SectionCard title="Sessões ativas">
                <div className="p-6 flex flex-col gap-3">
                  {[{ device: 'MacBook Pro — Chrome', local: 'São Paulo, SP', atual: true }, { device: 'iPhone 15 — Safari', local: 'São Paulo, SP', atual: false }].map((s) => (
                    <div key={s.device} data-card className="flex items-center justify-between p-3 rounded-xl border border-[#e7e5e4]">
                      <div><div className="text-[14px] font-semibold text-[#0c0a09]">{s.device}</div><div className="text-[12px] text-[#777169]">{s.local}</div></div>
                      {s.atual ? <span className="text-[11px] font-semibold text-emerald-600">Sessão atual</span> : <button className="text-[12px] font-medium text-red-600">Encerrar</button>}
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          );
        }
        return (
          <SectionCard title="Logs do sistema">
            <div className="p-6 flex flex-col gap-2 font-mono text-[12px]">
              {[
                { ts: '2026-03-10 14:25:01', nivel: 'INFO', msg: 'Usuário Ricardo Vieira autenticado' },
                { ts: '2026-03-10 14:20:15', nivel: 'INFO', msg: 'Processo #0012587 atualizado' },
                { ts: '2026-03-10 09:15:00', nivel: 'INFO', msg: 'Assinatura concluída — Contrato Silva' },
                { ts: '2026-03-09 16:30:22', nivel: 'WARN', msg: 'Tentativa de acesso inválido bloqueada' },
                { ts: '2026-03-09 11:00:05', nivel: 'INFO', msg: 'Documento enviado para assinatura' },
                { ts: '2026-03-08 08:30:10', nivel: 'ERROR', msg: 'Falha ao sincronizar com PJe — timeout' },
              ].map((l, i) => (
                <div key={i} data-card className="flex gap-3 p-2 rounded hover:bg-[#fafafa]">
                  <span className="text-[#a8a29e]">{l.ts}</span>
                  <span className={`font-semibold ${l.nivel === 'ERROR' ? 'text-red-600' : l.nivel === 'WARN' ? 'text-amber-600' : 'text-emerald-600'}`}>[{l.nivel}]</span>
                  <span className="text-[#292524]">{l.msg}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        );
      }}
    </TabbedPage>
  );
}
