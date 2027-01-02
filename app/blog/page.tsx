'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Newspaper, PenTool, TrendingUp, Mic } from 'lucide-react';

export default function BlogPage() {
  return (
    <FooterPage
      badge="Blog"
      title="Insights sobre tecnologia jurídica e gestão de escritórios"
      lead="Artigos, estudos de caso e análões sobre como a tecnologia está transformando a advocacia no Brasil e no mundo."
      sections={[
        {
          heading: 'Categorias',
          body: 'Navegue pelos temas que mais interessam à gestão do seu escritório.',
          grid: [
            { title: 'Gestão jurídica', description: 'Boas práticas para organizar processos, prazos e equipe.', icon: Newspaper },
            { title: 'Tecnologia', description: 'Automação, IA e ferramentas que mudam a rotina do escritório.', icon: TrendingUp },
            { title: 'LGPD e compliance', description: 'Tudo sobre conformidade e proteção de dados no meio jurídico.', icon: PenTool },
            { title: 'Podcast e entrevistas', description: 'Conversas com advogados que transformaram seus escritórios.', icon: Mic },
          ],
        },
        {
          heading: 'Em destaque',
          body: 'Os artigos mais lidos pelos nossos clientes nos últimos 30 dias.',
          grid: [
            { title: 'Como reduzir em 60% o tempo administrativo', description: 'Um estudo de caso com o escritório Vieira & Associados.', icon: Newspaper },
            { title: 'LGPD para advogados: o guia definitivo', description: 'Tudo que seu escritório precisa fazer para ficar em conformidade.', icon: PenTool },
          ],
        },
      ]}
      cta={{ title: 'Receba novos artigos no seu e-mail', description: 'Assine nossa newsletter quinzenal com os melhores conteúdos.', button: 'Assinar newsletter', href: '/contato' }}
      related={[
        { label: 'Novidades', href: '/novidades' },
        { label: 'Webinars', href: '/webinars' },
        { label: 'Comunidade', href: '/comunidade' },
      ]}
    />
  );
}
