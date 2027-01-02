'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Users, Target, Heart, Award, Scale } from 'lucide-react';

export default function SobreNosPage() {
  return (
    <FooterPage
      badge="Sobre nós"
      title="Tecnologia jurídica feita por quem entende do rito"
      lead="Fundada em 2021 por advogados e engenheiros, a Lexia nasceu para resolver uma frustração real: a gestão jurídica no Brasil ainda vive de planilhas e e-mails. Construímos a plataforma que gostaríamos de ter usado em nossos escritórios."
      sections={[
        {
          heading: 'Nossa missão',
          body: 'Democratizar o acesso à tecnologia jurídica de ponta, permitindo que escritos de todos os tamanhos operem com a mesma eficiência dos maiores escritórios do país.',
          grid: [
            { title: 'Para advogados', description: 'Menos tempo com planilhas, mais tempo com clientes e estratégia.', icon: Scale },
            { title: 'Para clientes', description: 'Transparência total sobre prazos, andamentos e documentos.', icon: Users },
            { title: 'Para a sociedade', description: 'Advocacia mais eficiente significa acesso à justiça mais amplo.', icon: Heart },
            { title: 'Para o futuro', description: 'Construir o ecossistema jurídico de referência na América Latina.', icon: Target },
          ],
        },
        {
          heading: 'Nossos valores',
          body: 'Princípios que guiam cada decisão de produto e de negócio.',
          grid: [
            { title: 'Excelência técnica', description: 'Engenharia de qualidade, segurança e performance em primeiro lugar.', icon: Award },
            { title: 'Foco no cliente', description: 'Cada feature nasce de conversas reais com escritórios.', icon: Users },
          ],
        },
      ]}
      cta={{ title: 'Venha fazer parte da história', description: 'Conheça nossas vagas abertas ou fale com o time de parcerias.', button: 'Ver carreiras', href: '/carreiras' }}
      related={[
        { label: 'Carreiras', href: '/carreiras' },
        { label: 'Blog', href: '/blog' },
        { label: 'Imprensa', href: '/imprensa' },
      ]}
    />
  );
}
