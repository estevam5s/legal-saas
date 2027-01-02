'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Clock, CheckCircle2, Server, AlertTriangle, Activity, FileText } from 'lucide-react';

export default function SlaPage() {
  return (
    <FooterPage
      badge="Legal"
      title="Acordo de nível de serviço (SLA)"
      lead="Nosso SLA define os compromissos de disponibilidade e suporte da plataforma Lexia para clientes dos planos Professional e Enterprise."
      sections={[
        {
          heading: "1. Disponibilidade",
          body: "Comprometemo-nos com 99,9% de uptime mensal, excluindo janelas de manutenção programadas.",
          grid: [
            { title: 'Uptime alvo', description: '99,9% mensal, medido por sistema externo de monitoramento.', icon: Activity },
            { title: 'Janelas de manutenção', description: 'Comunicadas com 72h de antecedência, fora do horário comercial.', icon: Clock },
          ],
        },
        {
          heading: "2. Suporte",
          body: "Tempos de resposta conforme o plano contratado.",
          grid: [
            { title: 'Professional', description: 'Resposta em até 8h úteis para tickets críticos.', icon: CheckCircle2 },
            { title: 'Enterprise', description: 'Resposta em até 1h, 24/7, com gerente de conta dedicado.', icon: CheckCircle2 },
          ],
        },
        {
          heading: "3. Créditos por indisponibilidade",
          body: "Se o SLA não for cumprido, oferecemos créditos proporcionais no mês seguinte.",
          grid: [
            { title: 'Abaixo de 99,9%', description: 'Crédito de 10% do valor mensal.', icon: AlertTriangle },
            { title: 'Abaixo de 99,0%', description: 'Crédito de 25% do valor mensal.', icon: AlertTriangle },
          ],
        },
        {
          heading: "4. Exclusões",
          body: "Não contam para o SLA: falhas de provedores externos, problemas na rede do cliente e força maior.",
          grid: [{ title: 'Infraestrutura', description: 'Detalhes em nossa página de Status.', icon: Server, href: '/status' }],
        },
        {
          heading: "5. Vigência",
          body: "SLA em vigor desde 19/07/2026, aplicável a planos pagos anuais.",
          grid: [{ title: 'Contato', description: 'Dúvidas: sla@lexia.app.', icon: FileText }],
        },
      ]}
      related={[
        { label: 'Status', href: '/status' },
        { label: 'Segurança', href: '/seguranca' },
        { label: 'Compliance', href: '/compliance' },
      ]}
    />
  );
}
