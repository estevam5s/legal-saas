'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Scale, FileSignature, Landmark, FolderArchive, ShieldCheck } from 'lucide-react';

export default function ModulosPage() {
  return (
    <FooterPage
      badge="Módulos"
      title="Cinco módulos. Um ecossistema jurídico completo."
      lead="A Lexia é composta por cinco módulos integrados que cobrem toda a operação de um escritório moderno — da gestão de processos à conformidade com a LGPD."
      sections={[
        {
          heading: 'Escritórios de Advocacia',
          body: 'Gestão de processos, clientes, agenda, tarefas e equipe em um só lugar.',
          grid: [
            { title: 'Gestão de processos', description: 'Cadastro, movimentações, audiências, prazos e partes vinculadas.', icon: Scale },
            { title: 'Agenda e tarefas', description: 'Calendário jurídico com lembretes automáticos e quadro Kanban de tarefas.', icon: Scale },
          ],
        },
        {
          heading: 'Assinaturas Digitais',
          body: 'Colete assinaturas com validade jurídica, fluxos customizáveis e auditoria completa.',
          grid: [{ title: 'Assinaturas digitais', description: 'Assinatura com certificado ICP-Brasil e trilhas de auditoria.', icon: FileSignature }],
        },
        {
          heading: 'Gestão de Licitações',
          body: 'Acompanhe editais, órgãos públicos, propostas, certidões e cronogramas.',
          grid: [{ title: 'Licitações', description: 'Monitoramento de editais e gestão de propostas com alertas de vencimento.', icon: Landmark }],
        },
        {
          heading: 'Documentos Jurídicos',
          body: 'Repositório com versionamento, OCR, tags e controle de permissões.',
          grid: [{ title: 'Documentos', description: 'Pastas, versionamento, busca por conteúdo e auditoria de acessos.', icon: FolderArchive }],
        },
        {
          heading: 'Sistema LGPD',
          body: 'Conformidade completa com a Lei Geral de Proteção de Dados.',
          grid: [{ title: 'LGPD', description: 'Inventário de dados, bases legais, consentimentos e gestão de solicitações.', icon: ShieldCheck }],
        },
      ]}
      cta={{ title: 'Experimente todos os módulos', description: 'Todos os módulos inclusos a partir do plano Professional.', button: 'Ver planos', href: '/precos' }}
      related={[
        { label: 'Recursos', href: '/recursos' },
        { label: 'Planos', href: '/precos' },
        { label: 'Segurança', href: '/seguranca' },
      ]}
    />
  );
}
