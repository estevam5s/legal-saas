'use client';

import FooterPage from '@/components/landing/FooterPage';
import { ShieldCheck, FileText, Scale, Globe, Lock, Award, Clock } from 'lucide-react';

export default function CompliancePage() {
  return (
    <FooterPage
      badge="Legal"
      title="Programa de compliance da Lexia"
      lead="Nosso programa de compliance reúne políticas, controles e certificações que garantem uma operação ética, segura e em conformidade com a legislação aplicável."
      sections={[
        {
          heading: "1. Governança e ética",
          body: "Mantemos um código de ética e um canal de denúncias acessível a colaboradores, clientes e parceiros.",
          grid: [
            { title: 'Código de ética', description: 'Princípios que guiam a conduta de toda a equipe.', icon: FileText },
            { title: 'Canal de denúncias', description: 'denuncias@lexia.app — sigiloso e independente.', icon: ShieldCheck },
          ],
        },
        {
          heading: "2. Certificações e frameworks",
          body: "Adotamos frameworks reconhecidos internacionalmente.",
          grid: [
            { title: 'ISO 27001', description: 'Gestão de segurança da informação.', icon: Award },
            { title: 'SOC 2 Type II', description: 'Controles de segurança e confidencialidade.', icon: Award },
            { title: 'LGPD', description: 'Conformidade com a legislação brasileira.', icon: Scale, href: '/lgpd' },
            { title: 'GDPR', description: 'Aderência aos princípios do regulamento europeu.', icon: Globe },
          ],
        },
        {
          heading: "3. Controles técnicos",
          body: "Controles que sustentam nosso programa de compliance.",
          grid: [
            { title: 'Criptografia', description: 'AES-256 em repouso e TLS 1.3 em trânsito.', icon: Lock },
            { title: 'Auditoria', description: 'Trilhas imutáveis de todas as ações sensíveis.', icon: FileText },
          ],
        },
        {
          heading: "4. Vigência",
          body: "Programa revisado anualmente por auditoria externa independente.",
          grid: [{ title: 'Última revisão', description: 'Junho de 2026.', icon: Clock }],
        },
      ]}
      cta={{ title: 'Quer ver nossos relatórios de auditoria?', description: 'Disponibilizamos relatórios sob NDA para clientes Enterprise.', button: 'Solicitar relatório', href: '/contato' }}
      related={[
        { label: 'Segurança', href: '/seguranca' },
        { label: 'LGPD', href: '/lgpd' },
        { label: 'SLA', href: '/sla' },
      ]}
    />
  );
}
