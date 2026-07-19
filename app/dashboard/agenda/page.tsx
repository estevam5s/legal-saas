'use client';

import React, { useEffect } from 'react';
import anime from 'animejs';
import { PageHeader, Card, Badge } from '@/components/dashboard/ui';
import { Plus, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

const eventos = [
  { dia: 12, mes: 'Mar', titulo: 'Audiência — Silva vs. Banco XYZ', hora: '14:00', local: 'Fórum Central — Sala 305', tipo: 'Audiência' },
  { dia: 15, mes: 'Mar', titulo: 'Prazo — Recurso de Apelação', hora: '23:59', local: 'TJSP — 2ª Câmara', tipo: 'Prazo' },
  { dia: 18, mes: 'Mar', titulo: 'Reunião — Construtora Alvorada', hora: '10:00', local: 'Escritório — Sala 4', tipo: 'Reunião' },
  { dia: 22, mes: 'Mar', titulo: 'Abertura de Edital — Pregão 045/2026', hora: '09:00', local: 'Portal ComprasNet', tipo: 'Licitação' },
  { dia: 25, mes: 'Mar', titulo: 'Audiência — Comércio & Cia', hora: '15:30', local: 'TRT — 2ª Região', tipo: 'Audiência' },
  { dia: 28, mes: 'Mar', titulo: 'Prazo — Manifestação sobre laudo', hora: '23:59', local: 'TJSP', tipo: 'Prazo' },
];

const tipoVariant: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  'Audiência': 'info',
  'Prazo': 'error',
  'Reunião': 'success',
  'Licitação': 'warning',
};

export default function AgendaPage() {
  useEffect(() => {
    anime({
      targets: '[data-event]',
      opacity: [0, 1],
      translateX: [-20, 0],
      duration: 500,
      delay: anime.stagger(80),
      easing: 'easeOutCubic',
    });
  }, []);

  return (
    <div>
      <PageHeader
        title="Agenda"
        description="6 eventos nos próximos 30 dias"
        actions={
          <button className="btn-primary text-[14px]">
            <Plus className="w-4 h-4" /> Novo evento
          </button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Calendar */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[16px] font-semibold text-[#0c0a09]">Março 2026</h3>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#f0efed] transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#f0efed] transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
              <div key={i} className="text-center text-[11px] font-semibold text-[#a8a29e] py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 35 }, (_, i) => {
              const day = i - 5;
              const hasEvent = [12, 15, 18, 22, 25, 28].includes(day);
              const isToday = day === 11;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex items-center justify-center text-[13px] cursor-pointer transition-colors ${
                    day < 1
                      ? 'text-[#e7e5e4]'
                      : hasEvent
                      ? 'bg-[#292524] text-white font-semibold'
                      : isToday
                      ? 'bg-[#f0efed] text-[#0c0a09] font-semibold'
                      : 'text-[#4e4e4e] hover:bg-[#f0efed]'
                  }`}
                >
                  {day >= 1 ? day : ''}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Upcoming */}
        <Card className="p-6">
          <h3 className="text-[15px] font-semibold text-[#0c0a09] mb-4">Próximos eventos</h3>
          <div className="flex flex-col gap-3">
            {eventos.map((e, i) => (
              <div key={i} data-event className="flex gap-3 p-3 rounded-xl border border-[#f0efed] hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f5] flex flex-col items-center justify-center shrink-0">
                  <span className="text-[16px] font-semibold text-[#0c0a09] leading-none">{e.dia}</span>
                  <span className="text-[9px] text-[#777169] uppercase mt-0.5">{e.mes}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-[12px] font-semibold text-[#0c0a09] truncate">{e.titulo}</h4>
                    <Badge variant={tipoVariant[e.tipo]}>{e.tipo}</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[#777169]">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{e.hora}</span>
                    <span className="flex items-center gap-1 truncate"><MapPin className="w-3 h-3" />{e.local}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
