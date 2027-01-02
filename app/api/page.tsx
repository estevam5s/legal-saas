'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Code, KeyRound, Terminal, Webhook, Database, FileJson } from 'lucide-react';

export default function ApiPage() {
  return (
    <FooterPage
      badge="API"
      title="Integre a Lexia ao seu ecossistema com nossa API REST"
      lead="A API da Lexia permite automatizar processos, sincronizar dados e construir integrações sob medida. Autenticação via API key e respostas em JSON."
      sections={[
        {
          heading: 'Autenticação',
          body: 'Todas as requisições exigem um token de acesso gerado nas configurações da sua conta.',
          grid: [
            { title: 'Obter API key', description: 'Gere e gerencie suas chaves em Configurações > API.', icon: KeyRound },
            { title: 'Autenticação', description: 'Envie o token no cabeçalho Authorization: Bearer <token>.', icon: Code },
          ],
        },
        {
          heading: 'Recursos principais',
          body: 'Endpoints disponíveis para leitura, criação e atualização de registros.',
          grid: [
            { title: 'Processos', description: 'GET /api/v1/processos — lista, cria e atualiza processos.', icon: Database },
            { title: 'Clientes', description: 'GET /api/v1/clientes — gestão de clientes e empresas.', icon: Database },
            { title: 'Documentos', description: 'POST /api/v1/documentos — upload e versionamento.', icon: FileJson },
            { title: 'Assinaturas', description: 'POST /api/v1/assinaturas — inicia fluxos de assinatura.', icon: Terminal },
          ],
        },
        {
          heading: 'Limites e cotas',
          body: 'Limites de taxa para garantir estabilidade para todos os clientes.',
          grid: [
            { title: 'Rate limit', description: '1.000 requisições por minuto por chave de API.', icon: Code },
            { title: 'Paginação', description: 'Resultados paginados em 50 registros por página.', icon: Database },
          ],
        },
      ]}
      cta={{ title: 'Pronto para integrar?', description: 'Leia a documentação completa e gere sua chave de API.', button: 'Ver documentação', href: '/documentacao' }}
      related={[
        { label: 'Webhooks', href: '/webhooks' },
        { label: 'Documentação', href: '/documentacao' },
        { label: 'Integrações', href: '/integracoes' },
      ]}
    />
  );
}
