'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Mail, MessageSquare, Calendar, FileText, Cloud, Code, Webhook, Database } from 'lucide-react';

export default function IntegracoesPage() {
  return (
    <FooterPage
      badge="Integrações"
      title="Conecte a Lexia às ferramentas que você já usa"
      lead="Integre seu e-mail, calendário, sistemas de comunicação e ERPs. Use a API REST e webhooks para construir fluxos sob medida."
      sections={[
        {
          heading: 'Integrações nativas',
          body: 'Conecte suas contas em poucos cliques e sincronize dados automaticamente.',
          grid: [
            { title: 'Gmail e Outlook', description: 'Capture e-mails de processos e transforme em andamentos automaticamente.', icon: Mail },
            { title: 'Google Calendar', description: 'Sincronize prazos e audiências com seu calendário pessoal.', icon: Calendar },
            { title: 'WhatsApp Business', description: 'Envie notificações de prazos e assinaturas para seus clientes.', icon: MessageSquare },
            { title: 'Armazenamento em nuvem', description: 'Conecte Google Drive, OneDrive ou Dropbox para backup de documentos.', icon: Cloud },
          ],
        },
        {
          heading: 'Para desenvolvedores',
          body: 'API REST completa e webhooks para integrar a Lexia ao seu ecossistema.',
          grid: [
            { title: 'API REST', description: 'Endpoints para processos, clientes, documentos e assinaturas.', icon: Code, href: '/api' },
            { title: 'Webhooks', description: 'Receba eventos em tempo real no seu sistema quando algo mudar.', icon: Webhook },
            { title: 'Exportação de dados', description: 'Exporte relatórios em CSV, XLSX e PDF via API.', icon: FileText },
            { title: 'Banco de dados dedicado', description: 'No plano Enterprise, oferecemos replicação para seu data warehouse.', icon: Database },
          ],
        },
      ]}
      cta={{ title: 'Quer uma integração sob medida?', description: 'Nossa equipe de parceiros desenha integrações personalizadas para o seu fluxo.', button: 'Falar com vendas', href: '/contato' }}
      related={[
        { label: 'API', href: '/api' },
        { label: 'Webhooks', href: '/webhooks' },
        { label: 'Documentação', href: '/documentacao' },
      ]}
    />
  );
}
