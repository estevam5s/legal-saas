'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Activity, Server, CheckCircle2, AlertTriangle, Clock, Zap } from 'lucide-react';

export default function StatusPage() {
  return (
    <FooterPage
      badge="Status"
      title="Status dos sistemas da Lexia"
      lead="Acompanhe em tempo real a disponibilidade dos serviços da Lexia. Atualizamos esta página a cada 60 segundos."
      sections={[
        {
          heading: 'Serviços',
          body: 'Situação atual de cada componente da plataforma.',
          grid: [
            { title: 'Aplicação principal', description: 'Operacional — 99,98% de uptime nos últimos 30 dias.', icon: CheckCircle2 },
            { title: 'API REST', description: 'Operacional — latência média de 120ms.', icon: CheckCircle2 },
            { title: 'Assinaturas digitais', description: 'Operacional — sem incidentes nas últimas 24h.', icon: CheckCircle2 },
            { title: 'Notificações', description: 'Operacional — e-mails e WhatsApp entregando normalmente.', icon: CheckCircle2 },
          ],
        },
        {
          heading: 'Histórico de incidentes',
          body: 'Últimos 90 dias sem incidentes relevantes.',
          grid: [
            { title: 'Sem incidentes', description: 'Nenhum incidente nos últimos 90 dias.', icon: AlertTriangle },
            { title: 'Manutenções programadas', description: 'Próxima janela de manutenção: 25/07 às 03h.', icon: Clock },
          ],
        },
        {
          heading: 'Métricas',
          body: 'Indicadores de saúde da plataforma.',
          grid: [
            { title: 'Uptime 30 dias', description: '99,98% — dentro do SLA de 99,9%.', icon: Activity },
            { title: 'Latência API', description: '120ms médios — abaixo de 200ms alvo.', icon: Zap },
          ],
        },
      ]}
      cta={{ title: 'Assine atualizações de status', description: 'Receba alertas por e-mail sempre que houver incidentes.', button: 'Inscrever-se', href: '/contato' }}
      related={[
        { label: 'SLA', href: '/sla' },
        { label: 'Segurança', href: '/seguranca' },
        { label: 'Documentação', href: '/documentacao' },
      ]}
    />
  );
}
