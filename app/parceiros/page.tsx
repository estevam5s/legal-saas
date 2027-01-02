'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Handshake, Building2, Percent, Code, FileText, Users } from 'lucide-react';

export default function ParceirosPage() {
  return (
    <FooterPage
      badge="Parceiros"
      title="Cresça com a rede de parceiros Lexia"
      lead="Advogados consultores, integradoras, OABs parceiras e desenvolvedores formam o ecossistema Lexia. Junte-se a quem já transforma escritórios com a nossa plataforma."
      sections={[
        {
          heading: 'Programas de parceria',
          body: 'Escolha o programa que melhor combina com o seu perfil de negócio.',
          grid: [
            { title: 'Parceiro Consultor', description: 'Indique a Lexia a escritórios e ganhe comissão recorrente.', icon: Percent },
            { title: 'Parceiro Integrador', description: 'Implemente a Lexia em clientes e preste serviços de onboarding.', icon: Building2 },
            { title: 'Parceiro Tecnológico', description: 'Construa integrações e apps sobre a API da Lexia.', icon: Code },
            { title: 'Parceiro de Conteúdo', description: 'Produza materiais e webinars com apoio da Lexia.', icon: FileText },
          ],
        },
        {
          heading: 'Por que se tornar parceiro',
          body: 'Benefícios pensados para profissionais que recomendam e implementam a Lexia.',
          grid: [
            { title: 'Comissão recorrente', description: 'Ganhe uma porcentagem mensal enquanto o cliente permanecer ativo.', icon: Percent },
            { title: 'Capacitação gratuita', description: 'Acesso a treinamentos e certificações oficiais Lexia.', icon: Users },
          ],
        },
      ]}
      cta={{ title: 'Quer se tornar parceiro?', description: 'Cadastre-se no programa e nossa equipe entrará em contato em 2 dias úteis.', button: 'Quero ser parceiro', href: '/contato' }}
      related={[
        { label: 'Integrações', href: '/integracoes' },
        { label: 'API', href: '/api' },
        { label: 'Contato', href: '/contato' },
      ]}
    />
  );
}
