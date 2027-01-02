'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Newspaper, Mic, Camera, Mail } from 'lucide-react';

export default function ImprensaPage() {
  return (
    <FooterPage
      badge="Imprensa"
      title="A Lexia na mídia e no noticiário"
      lead="Acompanhe as notícias, releases e aparições da Lexia na imprensa. Para entrevistas e declarações, fale com nosso time de comunicação."
      sections={[
        {
          heading: 'Contato para imprensa',
          body: 'Para entrevistas, declarações e materiais oficiais, entre em contato pelo canal exclusivo para jornalistas.',
          grid: [
            { title: 'Assessoria de imprensa', description: 'imprensa@lexia.app — resposta em até 24 horas úteis.', icon: Mail },
            { title: 'Kit de mídia', description: 'Logos, fotos e fatos oficiais disponíveis para download.', icon: Camera },
          ],
        },
        {
          heading: 'Aparições recentes',
          body: 'Matérias e entrevistas com a Lexia em veículos de tecnologia e jurídicos.',
          grid: [
            { title: 'Valor Econômico', description: '"Startups de legaltech crescem 40% no Brasil em 2025".', icon: Newspaper },
            { title: 'JOTA', description: '"Lexia lança módulo de conformidade LGPD para escritórios".', icon: Newspaper },
            { title: 'Podcast JuriTech', description: 'Entrevista com o CEO sobre o futuro da advocacia digital.', icon: Mic },
            { title: 'ConJur', description: 'Análise das novas ferramentas de gestão processual.', icon: Newspaper },
          ],
        },
      ]}
      cta={{ title: 'Precisa de um especialista?', description: 'Temos advogados e engenheiros disponíveis para comentar temas de tecnologia jurídica.', button: 'Falar com a assessoria', href: '/contato' }}
      related={[
        { label: 'Sobre nós', href: '/sobre-nos' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contato', href: '/contato' },
      ]}
    />
  );
}
