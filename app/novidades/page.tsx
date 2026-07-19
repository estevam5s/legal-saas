'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Sparkles, FileText, ShieldCheck, Bell, Zap } from 'lucide-react';

export default function NovidadesPage() {
  return (
    <FooterPage
      badge="Novidades"
      title="O que há de novo na Lexia"
      lead="Acompanhe as últimas atualizações, melhorias e novos módulos lançados para a plataforma Lexia. Atualizamos a plataforma quinzenalmente."
      sections={[
        {
          heading: 'Lançamentos recentes',
          body: 'Recursos e módulos adicionados nos últimos meses.',
          grid: [
            { title: 'Módulo LGPD completo', description: 'Inventário de dados, consentimentos e gestão de solicitações de titulares.', icon: ShieldCheck },
            { title: 'Notificações por WhatsApp', description: 'Alertas de prazos e assinaturas enviados diretamente no WhatsApp.', icon: Bell },
            { title: 'Busca global inteligente', description: 'Encontre qualquer registro em segundos com a nova busca global.', icon: Zap },
            { title: 'Relatórios gerenciais 2.0', description: 'Dashboards renovados com indicadores em tempo real e exportação.', icon: FileText },
          ],
        },
        {
          heading: 'Melhorias contínuas',
          body: 'Performance, estabilidade e pequenos ajustes que fazem a diferença na rotina do escritório.',
          grid: [
            { title: 'Performance', description: 'Carregamento 40% mais rápido das listas de processos.', icon: Zap },
            { title: 'UX refinado', description: 'Ajustes de interface em todo o dashboard para mais clareza.', icon: Sparkles },
          ],
        },
      ]}
      cta={{ title: 'Quer sugerir uma novidade?', description: 'Sua opinião ajuda a priorizar o roadmap. Envie sua sugestão para o time de produto.', button: 'Enviar sugestão', href: '/contato' }}
      related={[
        { label: 'Blog', href: '/blog' },
        { label: 'Webinars', href: '/webinars' },
        { label: 'Comunidade', href: '/comunidade' },
      ]}
    />
  );
}
