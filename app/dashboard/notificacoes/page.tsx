'use client';

import React, { useEffect } from 'react';
import anime from 'animejs';
import { PageHeader, Card, Badge } from '@/components/dashboard/ui';
import { Bell, CheckCircle2, AlertCircle, FileSignature, Scale, Wallet, ShieldCheck, Check } from 'lucide-react';

const notificacoes = [
  { icon: AlertCircle, color: 'bg-red-100 text-red-600', titulo: 'Prazo crítico — Recurso de Apelação', desc: 'Faltam 2 dias para o prazo final do processo #0012588', tempo: 'há 1 hora', lida: false },
  { icon: Scale, color: 'bg-blue-100 text-blue-600', titulo: 'Nova movimentação processual', desc: 'TJSP — Audiência marcada para 15/03 no processo Silva vs. Banco XYZ', tempo: 'há 3 horas', lida: false },
  { icon: FileSignature, color: 'bg-emerald-100 text-emerald-600', titulo: 'Documento assinado', desc: 'Contrato de honorários assinado por Maria Silva', tempo: 'há 5 horas', lida: false },
  { icon: Wallet, color: 'bg-violet-100 text-violet-600', titulo: 'Pagamento recebido', desc: 'R$ 12.500,00 — Construtora Alvorada S.A.', tempo: 'ontem', lida: true },
  { icon: ShieldCheck, color: 'bg-stone-100 text-stone-600', titulo: 'Solicitação LGPD registrada', desc: 'Titular solicitou acesso aos dados — prazo de 15 dias', tempo: 'ontem', lida: true },
  { icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-600', titulo: 'Processo concluído', desc: 'Processo #0012590 arquivado — Acordo homologado', tempo: '2 dias', lida: true },
];

export default function NotificacoesPage() {
  useEffect(() => {
    anime({
      targets: '[data-item]',
      opacity: [0, 1],
      translateX: [-16, 0],
      duration: 400,
      delay: anime.stagger(60),
      easing: 'easeOutCubic',
    });
  }, []);

  return (
    <div>
      <PageHeader
        title="Notificações"
        description="3 não lidas · 8 no total"
        actions={
          <button className="px-4 py-2 rounded-lg text-[14px] font-medium text-[#4e4e4e] border border-[#e7e5e4] bg-white hover:bg-[#f5f5f5] flex items-center gap-2 transition-colors">
            <Check className="w-4 h-4" /> Marcar todas como lidas
          </button>
        }
      />

      <Card className="divide-y divide-[#f0efed]">
        {notificacoes.map((n, i) => (
          <div key={i} data-item className={`flex gap-4 p-4 hover:bg-[#fafafa] transition-colors ${!n.lida ? 'bg-blue-50/30' : ''}`}>
            <div className={`w-10 h-10 rounded-xl ${n.color} flex items-center justify-center shrink-0`}>
              <n.icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-[#0c0a09]">{n.titulo}</h3>
                <div className="flex items-center gap-2">
                  {!n.lida && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                  <span className="text-[11px] text-[#a8a29e] whitespace-nowrap">{n.tempo}</span>
                </div>
              </div>
              <p className="text-[13px] text-[#777169] mt-0.5">{n.desc}</p>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
