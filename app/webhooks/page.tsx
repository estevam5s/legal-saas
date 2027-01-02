'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Webhook, Code, Terminal, Bell, RefreshCw, ShieldCheck } from 'lucide-react';

export default function WebhooksPage() {
  return (
    <FooterPage
      badge="Recursos"
      title="Receba eventos da Lexia em tempo real com webhooks"
      lead="Webhooks permitem que sistemas externos sejam notificados instantaneamente quando algo acontece na sua conta — um processo se movimenta, uma assinatura é concluída, um prazo se aproxima."
      sections={[
        {
          heading: "Como funcionam",
          body: "Ao inscrever uma URL em um evento, enviamos um POST HTTP com o payload em JSON sempre que o evento ocorre. Você confirma o recebimento respondendo com status 2xx.",
          grid: [
            { title: 'Assinatura HMAC', description: 'Cada payload é assinado para você validar a autenticidade.', icon: ShieldCheck },
            { title: 'Retentativas', description: 'Em caso de falha, retentamos em backoff exponencial por 24h.', icon: RefreshCw },
          ],
        },
        {
          heading: "Eventos disponíveis",
          body: "Principais eventos que você pode assinar.",
          grid: [
            { title: 'processo.movimentado', description: 'Disparado quando há nova movimentação processual.', icon: Bell },
            { title: 'assinatura.concluida', description: 'Quando todos os signatários assinam o documento.', icon: Bell },
            { title: 'prazo.proximo', description: 'Alerta de prazo próximo do vencimento.', icon: Bell },
            { title: 'documento.criado', description: 'Quando um novo documento é adicionado à pasta.', icon: Bell },
          ],
        },
        {
          heading: "Para desenvolvedores",
          body: "Ferramentas para integrar webhooks rapidamente.",
          grid: [
            { title: 'CLI de testes', description: 'Teste webhooks localmente com nosso CLI.', icon: Terminal },
            { title: 'SDKs', description: 'Validação de assinatura HMAC em JavaScript e Python.', icon: Code },
          ],
        },
      ]}
      cta={{ title: 'Pronto para configurar webhooks?', description: 'Leia a documentação e crie sua primeira inscrição em minutos.', button: 'Ver documentação', href: '/documentacao' }}
      related={[
        { label: 'API', href: '/api' },
        { label: 'Documentação', href: '/documentacao' },
        { label: 'Integrações', href: '/integracoes' },
      ]}
    />
  );
}
