'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Video, Calendar, PlayCircle, Users, Mic, MonitorPlay } from 'lucide-react';

export default function WebinarsPage() {
  return (
    <FooterPage
      badge="Webinars"
      title="Aprenda com especialistas em tecnologia jurídica"
      lead="Webinars ao vivo e gravados sobre gestão de escritórios, LGPD, assinaturas digitais e produtividade. Inscreva-se e participe gratuitamente."
      sections={[
        {
          heading: 'Próximos webinars',
          body: 'Sessões ao vivo agendadas para as próximas semanas.',
          grid: [
            { title: 'LGPD na prática para escritórios', description: '25/07 — 16h — com Dra. Ana Ribeiro.', icon: Calendar },
            { title: 'Como organizar processos sem planilhas', description: '01/08 — 11h — com Dr. Felipe Costa.', icon: Calendar },
          ],
        },
        {
          heading: 'On-demand',
          body: 'Webinars gravados disponíveis a qualquer momento.',
          grid: [
            { title: 'Automação de assinaturas', description: 'Como reduzir 80% do tempo de coleta de assinaturas.', icon: PlayCircle },
            { title: 'Gestão de licitações para advogados', description: 'Acompanhe editais sem perder vencimentos.', icon: MonitorPlay },
            { title: 'Indicadores jurídicos que importam', description: 'Defina e acompanhe KPIs do seu escritório.', icon: Users },
            { title: 'Podcast JuriTech ao vivo', description: 'Entrevistas com advogados que inovam.', icon: Mic },
          ],
        },
      ]}
      cta={{ title: 'Quer um webinar exclusivo para seu escritório?', description: 'Oferecemos sessões privadas de onboarding e treinamento.', button: 'Solicitar treinamento', href: '/contato' }}
      related={[
        { label: 'Blog', href: '/blog' },
        { label: 'Novidades', href: '/novidades' },
        { label: 'Comunidade', href: '/comunidade' },
      ]}
    />
  );
}
