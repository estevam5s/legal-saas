'use client';

import FooterPage from '@/components/landing/FooterPage';
import { HelpCircle, Search, BookOpen, MessageSquare, Video, Mail } from 'lucide-react';

export default function CentralDeAjudaPage() {
  return (
    <FooterPage
      badge="Central de ajuda"
      title="Como podemos ajudar?"
      lead="Encontre respostas rápidas para dúvidas comuns, tutoriais e guias passo a passo. Se não encontrar, fale com o suporte."
      sections={[
        {
          heading: 'Pesquise por tema',
          body: 'As categorias mais procuradas pelos nossos clientes.',
          grid: [
            { title: 'Primeiros passos', description: 'Configuração inicial, convite de equipe e importação de dados.', icon: BookOpen },
            { title: 'Cobrança e planos', description: 'Como alterar plano, adicionar usuários e emitir notas.', icon: HelpCircle },
            { title: 'Processos e prazos', description: 'Como cadastrar processos e configurar alertas.', icon: Search },
            { title: 'Assinaturas digitais', description: 'Configurar fluxos e enviar documentos para assinatura.', icon: MessageSquare },
          ],
        },
        {
          heading: 'Outros canais',
          body: 'Se a documentação não resolver, fale com a gente.',
          grid: [
            { title: 'Suporte por e-mail', description: 'suporte@lexia.app — resposta em até 24h úteis.', icon: Mail },
            { title: 'Webinars de treinamento', description: 'Sessões ao vivo toda semana para novos usuários.', icon: Video, href: '/webinars' },
          ],
        },
      ]}
      cta={{ title: 'Ainda com dúvidas?', description: 'Nossa equipe de suporte está pronta para ajudar.', button: 'Abrir ticket', href: '/contato' }}
      related={[
        { label: 'Documentação', href: '/documentacao' },
        { label: 'Webinars', href: '/webinars' },
        { label: 'Contato', href: '/contato' },
      ]}
    />
  );
}
