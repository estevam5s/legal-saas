'use client';

import FooterPage from '@/components/landing/FooterPage';
import { ShieldCheck, Database, FileText, UserCheck, Lock, Eye, AlertTriangle, Clock } from 'lucide-react';

export default function LgpdPage() {
  return (
    <FooterPage
      badge="Legal"
      title="LGPD: como a Lexia ajuda seu escritório a cumprir a lei"
      lead="A Lei Geral de Proteção de Dados (Lei 13.709/2018) impõe obrigações a todo escritório que trata dados pessoais. A Lexia oferece ferramentas para facilitar essa conformidade."
      sections={[
        {
          heading: "O que é a LGPD",
          body: "A LGPD regula o tratamento de dados pessoais no Brasil, garantindo aos titulares direitos sobre suas informações e impondo responsabilidades aos controladores.",
          grid: [
            { title: 'Bases legais', description: 'Consentimento, contrato, obrigação legal e legítimo interesse.', icon: FileText },
            { title: 'Direitos do titular', description: 'Acesso, correção, portabilidade e exclusão de dados.', icon: UserCheck },
          ],
        },
        {
          heading: "Recursos da Lexia para conformidade",
          body: "Ferramentas integradas para apoiar seu programa de conformidade.",
          grid: [
            { title: 'Inventário de dados', description: 'Mapeie todos os dados pessoais tratados pelo escritório.', icon: Database },
            { title: 'Gestão de consentimentos', description: 'Registre e comprove consentimentos dos titulares.', icon: ShieldCheck },
            { title: 'Solicitações de titulares', description: 'Atenda pedidos de acesso, correção e exclusão.', icon: Eye },
            { title: 'Registro de incidentes', description: 'Documente incidentes de segurança conforme a ANPD.', icon: AlertTriangle },
          ],
        },
        {
          heading: "Sua responsabilidade",
          body: "A Lexia é uma ferramenta que apoia a conformidade, mas a responsabilidade legal pelo tratamento de dados permanece com o escritório.",
          grid: [
            { title: 'Encarregado (DPO)', description: 'Designe um encarregado e divulgue o canal de contato.', icon: UserCheck },
            { title: 'Política de privacidade', description: 'Mantenha uma política clara e acessível.', icon: FileText },
          ],
        },
        {
          heading: "Atenção",
          body: "As informações aqui apresentadas não constituem aconselhamento jurídico. Consulte um especialista para o seu caso concreto.",
          grid: [{ title: 'Vigência', description: 'Conteúdo atualizado em 19/07/2026.', icon: Clock }],
        },
      ]}
      cta={{ title: 'Conformidade LGPD sem complicação', description: 'O módulo LGPD da Lexia está disponível a partir do plano Professional.', button: 'Ver planos', href: '/precos' }}
      related={[
        { label: 'Privacidade', href: '/privacidade' },
        { label: 'Segurança', href: '/seguranca' },
        { label: 'Compliance', href: '/compliance' },
      ]}
    />
  );
}
