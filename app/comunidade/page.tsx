'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Users, MessageSquare, Heart, Star, Award, Sparkles } from 'lucide-react';

export default function ComunidadePage() {
  return (
    <FooterPage
      badge="Comunidade"
      title="Junte-se à comunidade Lexia"
      lead="Milhares de advogados trocam experiências, dicas e melhores práticas na comunidade Lexia. Faça parte do maior grupo de tecnologia jurídica do Brasil."
      sections={[
        {
          heading: 'Onde estamos',
          body: 'Escolha o canal que mais combina com você para conversar com a comunidade.',
          grid: [
            { title: 'Fórum oficial', description: 'Dúvidas, sugestões e casos de sucesso — em forum.lexia.app.', icon: MessageSquare },
            { title: 'Grupo no WhatsApp', description: 'Grupos temáticos por módulo e por região.', icon: Users },
            { title: 'Embaixadores', description: 'Conheça os advogados que representam a Lexia no Brasil.', icon: Award },
            { title: 'Cases de clientes', description: 'Histórias de escritórios que transformaram sua gestão.', icon: Star },
          ],
        },
        {
          heading: 'Participe',
          body: 'Formas de contribuir com a comunidade Lexia.',
          grid: [
            { title: 'Compartilhe seu caso', description: 'Mostre como a Lexia mudou seu escritório.', icon: Heart },
            { title: 'Sugira melhorias', description: 'Ajude a priorizar o roadmap com sua opinião.', icon: Sparkles },
          ],
        },
      ]}
      cta={{ title: 'Pronto para fazer parte?', description: 'Entre na comunidade e conecte-se com outros advogados que usam a Lexia.', button: 'Entrar na comunidade', href: '/contato' }}
      related={[
        { label: 'Blog', href: '/blog' },
        { label: 'Webinars', href: '/webinars' },
        { label: 'Parceiros', href: '/parceiros' },
      ]}
    />
  );
}
