'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Scale, FileText, ShieldCheck, Clock, Users, BarChart3, Bell, Search } from 'lucide-react';

export default function RecursosPage() {
  return (
    <FooterPage
      badge="Recursos"
      title="Tudo o que seu escritório precisa, em um só lugar"
      lead="A Lexia reúne gestão de processos, assinaturas digitais, licitações, documentos e conformidade LGPD em uma plataforma integrada, projetada para a realidade dos escritórios de advocacia brasileiros."
      sections={[
        {
          heading: 'Gestão jurídica completa',
          body: 'Centralize processos, prazos, audiências e partes com alertas automáticos que impedem perda de prazos.',
          grid: [
            { title: 'Processos e prazos', description: 'Acompanhe movimentações, audiências e prazos com alertas antecipados.', icon: Scale },
            { title: 'Busca inteligente', description: 'Encontre processos, clientes e documentos em segundos com a busca global.', icon: Search },
            { title: 'Agenda integrada', description: 'Calendário sincronizado com prazos processuais e compromissos.', icon: Clock },
            { title: 'Notificações', description: 'Receba alertas por e-mail, push e WhatsApp sobre o que importa.', icon: Bell },
          ],
        },
        {
          heading: 'Módulos especializados',
          body: 'Cada módulo resolve uma dor específica do escritório, com fluxos pensados para a rotiva jurídica.',
          grid: [
            { title: 'Assinaturas digitais', description: 'Colete assinaturas com validade jurídica e trilhas de auditoria.', icon: FileText, href: '/assinaturas' },
            { title: 'Conformidade LGPD', description: 'Inventário de dados, consentimentos e gestão de solicitações de titulares.', icon: ShieldCheck, href: '/lgpd' },
            { title: 'Gestão de clientes', description: 'CRM jurídico com pipeline de captação e histórico completo.', icon: Users },
            { title: 'Relatórios gerenciais', description: 'Indicadores de produtividade, financeiros e jurídicos em tempo real.', icon: BarChart3 },
          ],
        },
      ]}
      cta={{ title: 'Pronto para conhecer a Lexia?', description: 'Comece grátis por 14 dias, sem cartão de crédito.', button: 'Começar agora', href: '/login' }}
      related={[
        { label: 'Módulos', href: '/modulos' },
        { label: 'Planos', href: '/precos' },
        { label: 'Integrações', href: '/integracoes' },
      ]}
    />
  );
}
