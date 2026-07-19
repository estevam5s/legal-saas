'use client';

import FooterPage from '@/components/landing/FooterPage';
import { ShieldCheck, Lock, KeyRound, Fingerprint, FileCheck, Server, Eye, RefreshCw } from 'lucide-react';

export default function SegurancaPage() {
  return (
    <FooterPage
      badge="Segurança"
      title="Segurança e conformidade no nível dos maiores escritórios"
      lead="Protegemos seus dados com criptografia ponta a ponta, certificações ISO e práticas de segurança auditadas. Sua confiança é nossa prioridade."
      sections={[
        {
          heading: 'Criptografia e proteção de dados',
          body: 'Todos os dados em trânsito e em repouso são criptografados com padrões de mercado.',
          grid: [
            { title: 'Criptografia AES-256', description: 'Dados em repouso criptografados com AES-256 no plano Enterprise.', icon: Lock },
            { title: 'TLS 1.3', description: 'Comunicação criptografada ponta a ponta com TLS 1.3.', icon: Server },
            { title: 'Backup automático', description: 'Backups diários com retenção de 30 dias e recuperação point-in-time.', icon: RefreshCw },
          ],
        },
        {
          heading: 'Controle de acesso',
          body: 'Gerencie quem acessa o quê, com auditoria completa de todas as ações.',
          grid: [
            { title: 'SSO e SAML', description: 'Single sign-on com SAML 2.0 e integração com provedores corporativos.', icon: KeyRound },
            { title: 'Autenticação 2FA', description: 'Dois fatores via app autenticador ou SMS.', icon: Fingerprint },
            { title: 'Permissões granulares', description: 'Controle de acesso por papel, por módulo e por processo.', icon: Eye },
            { title: 'Trilha de auditoria', description: 'Registro imutável de todas as ações sensíveis.', icon: FileCheck },
          ],
        },
        {
          heading: 'Conformidade',
          body: 'Aderimos aos principais frameworks de segurança e privacidade.',
          grid: [
            { title: 'LGPD', description: 'Conformidade com a Lei Geral de Proteção de Dados brasileira.', icon: ShieldCheck, href: '/lgpd' },
            { title: 'ISO 27001', description: 'Gestão de segurança da informação certificado.', icon: ShieldCheck },
            { title: 'SOC 2 Type II', description: 'Controles de segurança, disponibilidade e confidencialidade.', icon: ShieldCheck },
          ],
        },
      ]}
      cta={{ title: 'Tem dúvidas sobre segurança?', description: 'Converse com nosso time de segurança ou solicite nosso relatório de auditoria.', button: 'Falar com segurança', href: '/contato' }}
      related={[
        { label: 'LGPD', href: '/lgpd' },
        { label: 'Compliance', href: '/compliance' },
        { label: 'SLA', href: '/sla' },
      ]}
    />
  );
}
