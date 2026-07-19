'use client';

import FooterPage from '@/components/landing/FooterPage';
import { BookOpen, Code, Terminal, Webhook, Database, FileText } from 'lucide-react';

export default function DocumentacaoPage() {
  return (
    <FooterPage
      badge="Documentação"
      title="Tudo o que você precisa para construir com a Lexia"
      lead="Guias, referências de API, tutoriais e exemplos para integrar, automatizar e personalizar a Lexia ao seu fluxo de trabalho."
      sections={[
        {
          heading: 'Primeiros passos',
          body: 'Comece aqui se você é novo na Lexia ou está integrando pela primeira vez.',
          grid: [
            { title: 'Visão geral da plataforma', description: 'Conheça módulos, conceitos e fluxos principais.', icon: BookOpen },
            { title: 'Autenticação', description: 'Como obter e usar tokens de acesso na API.', icon: Code },
            { title: 'Primeira integração', description: 'Tutorial passo a passo em 15 minutos.', icon: Terminal },
            { title: 'SDKs oficiais', description: 'Bibliotecas para JavaScript, Python e PHP.', icon: FileText },
          ],
        },
        {
          heading: 'Referência',
          body: 'Documentação técnica detalhada para desenvolvedores.',
          grid: [
            { title: 'API REST', description: 'Endpoints, parâmetros e exemplos de resposta.', icon: Code, href: '/api' },
            { title: 'Webhooks', description: 'Eventos disponíveis e como assiná-los.', icon: Webhook, href: '/webhooks' },
            { title: 'Esquemas de dados', description: 'Estrutura completa de processos, clientes e documentos.', icon: Database },
          ],
        },
      ]}
      cta={{ title: 'Não encontrou o que procura?', description: 'Acesse a central de ajuda ou fale com o suporte técnico.', button: 'Ir para a central de ajuda', href: '/central-de-ajuda' }}
      related={[
        { label: 'API', href: '/api' },
        { label: 'Webhooks', href: '/webhooks' },
        { label: 'Central de ajuda', href: '/central-de-ajuda' },
      ]}
    />
  );
}
