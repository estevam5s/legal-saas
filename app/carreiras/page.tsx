'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Briefcase, Code, PenTool, Headphones, Rocket, Heart } from 'lucide-react';

export default function CarreirasPage() {
  return (
    <FooterPage
      badge="Carreiras"
      title="Construa o futuro da advocacia brasileira"
      lead="Somos um time de engenheiros, designers e advogados obcecados por resolver problemas reais do mundo jurídico. Procuramos pessoas que queiram construir produtos que importam."
      sections={[
        {
          heading: 'Vagas abertas',
          body: 'Estamos sempre em busca de talento excepcional. Confira nossas posições abertas.',
          grid: [
            { title: 'Engenheiro de Software Sênior', description: 'TypeScript, Next.js e arquiteturas escaláveis. Remoto.', icon: Code },
            { title: 'Designer de Produto', description: 'UX/UI com portfólio de produtos B2B. São Paulo ou remoto.', icon: PenTool },
            { title: 'Especialista em Suporte', description: 'Atendimento a escritórios e resolução de tickets. Remoto.', icon: Headphones },
            { title: 'Gerente de Produto', description: 'Roadmap, discovery e métricas para o módulo de processos.', icon: Briefcase },
          ],
        },
        {
          heading: 'Nossa cultura',
          body: 'Como trabalhamos e o que valorizamos no dia a dia.',
          grid: [
            { title: 'Autonomia', description: 'Damos contexto, não ordens. Você decide como entregar.', icon: Rocket },
            { title: 'Cuidado', description: 'Respeito, inclusão e saúde mental são prioridade real.', icon: Heart },
          ],
        },
      ]}
      cta={{ title: 'Não encontrou sua vaga?', description: 'Mande seu currículo para carreiras@lexia.app e diga como você quer contribuir.', button: 'Enviar currículo', href: '/contato' }}
      related={[
        { label: 'Sobre nós', href: '/sobre-nos' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contato', href: '/contato' },
      ]}
    />
  );
}
