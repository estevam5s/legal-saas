'use client';

import FooterPage from '@/components/landing/FooterPage';
import { ShieldCheck, Lock, Eye, Database, UserCheck, FileText, Globe, Clock } from 'lucide-react';

export default function PrivacidadePage() {
  return (
    <FooterPage
      badge="Legal"
      title="Política de privacidade"
      lead="Sua privacidade é prioridade na Lexia. Esta política descreve como coletamos, usamos, compartilhamos e protegemos os seus dados pessoais, em conformidade com a LGPD."
      sections={[
        {
          heading: "1. Dados que coletamos",
          body: "Coletamos apenas os dados necessários para o funcionamento da plataforma e a prestação dos serviços contratados.",
          grid: [
            { title: 'Dados de cadastro', description: 'Nome, e-mail, telefone e dados do escritório.', icon: UserCheck },
            { title: 'Dados de uso', description: 'Logs de acesso, preferências e métricas de utilização.', icon: Database },
          ],
        },
        {
          heading: "2. Como usamos seus dados",
          body: "Utilizamos seus dados para prestar o serviço, enviar notificações, melhorar a plataforma e cumprir obrigações legais.",
          grid: [
            { title: 'Prestação do serviço', description: 'Funcionamento da plataforma e suporte.', icon: FileText },
            { title: 'Melhoria contínua', description: 'Análise de uso para evolução do produto.', icon: Eye },
          ],
        },
        {
          heading: "3. Compartilhamento",
          body: "Não vendemos seus dados. Compartilhamos apenas com provedores essenciais ao serviço (hospedagem, e-mail, assinaturas) e quando exigido por lei.",
        },
        {
          heading: "4. Seus direitos",
          body: "Você pode acessar, corrigir, portar ou excluir seus dados pessoais a qualquer momento, conforme a LGPD.",
          grid: [
            { title: 'Acesso e portabilidade', description: 'Exporte seus dados em formato estruturado.', icon: Database },
            { title: 'Exclusão', description: 'Solicite a exclusão da sua conta e dados.', icon: Lock },
          ],
        },
        {
          heading: "5. Segurança",
          body: "Aplicamos criptografia, controles de acesso e auditorias para proteger seus dados. Mais detalhes em nossa página de Segurança.",
          grid: [{ title: 'Saiba mais', description: 'Veja nossas práticas de segurança e certificações.', icon: ShieldCheck, href: '/seguranca' }],
        },
        {
          heading: "6. Contato do DPO",
          body: "Para exercer seus direitos ou tirar dúvidas sobre privacidade, escreva para dpo@lexia.app.",
          grid: [
            { title: 'DPO Lexia', description: 'dpo@lexia.app — resposta em até 15 dias.', icon: FileText },
            { title: 'Vigência', description: 'Política em vigor desde 19/07/2026.', icon: Clock },
          ],
        },
      ]}
      related={[
        { label: 'LGPD', href: '/lgpd' },
        { label: 'Cookies', href: '/cookies' },
        { label: 'Termos de uso', href: '/termos-de-uso' },
      ]}
    />
  );
}
