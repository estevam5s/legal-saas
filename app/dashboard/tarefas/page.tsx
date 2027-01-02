'use client';

import React, { useState, useEffect } from 'react';
import anime from 'animejs';
import { PageHeader, Card, Badge } from '@/components/dashboard/ui';
import { Plus, CheckCircle2, Clock, AlertCircle, User, Calendar } from 'lucide-react';

type Task = {
  id: string;
  titulo: string;
  descricao: string;
  responsavel: string;
  prazo: string;
  prioridade: 'Alta' | 'Média' | 'Baixa';
  coluna: 'backlog' | 'andamento' | 'revisao' | 'concluido';
};

const initialTasks: Task[] = [
  { id: '1', titulo: 'Preparar petição inicial', descricao: 'Processo Silva vs. Banco XYZ', responsavel: 'Carolina', prazo: '15/03', prioridade: 'Alta', coluna: 'andamento' },
  { id: '2', titulo: 'Revisar contrato Alvorada', descricao: 'Verificar cláusulas de honorários', responsavel: 'Ricardo', prazo: '14/03', prioridade: 'Média', coluna: 'andamento' },
  { id: '3', titulo: 'Coletar documentos para perícia', descricao: 'Tech Solutions — laudo técnico', responsavel: 'Felipe', prazo: '18/03', prioridade: 'Alta', coluna: 'backlog' },
  { id: '4', titulo: 'Agendar audiência', descricao: 'Comércio & Cia — TRT 2ª Região', responsavel: 'Ana', prazo: '20/03', prioridade: 'Média', coluna: 'backlog' },
  { id: '5', titulo: 'Manifestação sobre laudo', descricao: 'Indústria Ferreira — TJSP', responsavel: 'Ricardo', prazo: '25/03', prioridade: 'Baixa', coluna: 'revisao' },
  { id: '6', titulo: 'Protocolar recurso', descricao: 'Alvorada — Recurso ordinário', responsavel: 'Carolina', prazo: '22/03', prioridade: 'Alta', coluna: 'revisao' },
  { id: '7', titulo: 'Enviar contrato para assinatura', descricao: 'Maria Silva — honorários', responsavel: 'Ana', prazo: '10/03', prioridade: 'Média', coluna: 'concluido' },
  { id: '8', titulo: 'Atualizar base LGPD', descricao: 'Inventário de dados mensal', responsavel: 'Bruno', prazo: '05/03', prioridade: 'Baixa', coluna: 'concluido' },
];

const columns = [
  { id: 'backlog', label: 'Backlog', color: 'bg-stone-100 text-stone-700' },
  { id: 'andamento', label: 'Em Andamento', color: 'bg-blue-100 text-blue-700' },
  { id: 'revisao', label: 'Revisão', color: 'bg-amber-100 text-amber-700' },
  { id: 'concluido', label: 'Concluído', color: 'bg-emerald-100 text-emerald-700' },
] as const;

export default function TarefasPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [dragged, setDragged] = useState<string | null>(null);

  useEffect(() => {
    anime({
      targets: '[data-task]',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 400,
      delay: anime.stagger(40),
      easing: 'easeOutCubic',
    });
  }, []);

  const handleDragStart = (id: string) => setDragged(id);
  const handleDrop = (col: Task['coluna']) => {
    if (dragged) {
      setTasks(tasks.map((t) => t.id === dragged ? { ...t, coluna: col } : t));
      setDragged(null);
    }
  };

  const prioridadeVariant = { 'Alta': 'error', 'Média': 'warning', 'Baixa': 'default' } as const;

  return (
    <div>
      <PageHeader
        title="Tarefas"
        description="Quadro Kanban — 14 tarefas ativas"
        actions={<button className="btn-primary text-[14px]"><Plus className="w-4 h-4" /> Nova tarefa</button>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {columns.map((col) => {
          const count = tasks.filter((t) => t.coluna === col.id).length;
          return (
            <Card key={col.id} className="p-4 flex items-center gap-3">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${col.color}`}>{col.label}</span>
              <span className="text-[22px] font-semibold text-[#0c0a09] ml-auto">{count}</span>
            </Card>
          );
        })}
      </div>

      {/* Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(col.id)}
            className="bg-[#fafafa] rounded-2xl border border-[#e7e5e4] p-3 min-h-[400px]"
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${col.color}`}>{col.label}</span>
              <span className="text-[12px] text-[#a8a29e]">{tasks.filter((t) => t.coluna === col.id).length}</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {tasks.filter((t) => t.coluna === col.id).map((task) => (
                <div
                  key={task.id}
                  data-task
                  draggable
                  onDragStart={() => handleDragStart(task.id)}
                  className="bg-white rounded-xl border border-[#e7e5e4] p-4 cursor-move hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant={prioridadeVariant[task.prioridade]}>{task.prioridade}</Badge>
                    <span className="text-[11px] text-[#a8a29e]">#{task.id}</span>
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#0c0a09] mb-1">{task.titulo}</h4>
                  <p className="text-[12px] text-[#777169] mb-3">{task.descricao}</p>
                  <div className="flex items-center justify-between text-[11px] text-[#777169] pt-2 border-t border-[#f0efed]">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{task.responsavel}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{task.prazo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
