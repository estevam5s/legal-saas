'use client';

import FooterPage from '@/components/landing/FooterPage';
import { FileText, Scale, ShieldCheck, Clock, Globe, UserCheck } from 'lucide-react';

export default function TermosDeUsoPage() {
  return (
    <FooterPage
      badge="Legal"
      title="Termos de uso"
      lead="Estes Termos de Uso regem o acesso e a utilização da plataforma Lexia. Ao usar a plataforma, você concorda com os termos descritos abaixo."
      sections={[
        {
          heading: "1. Aceitação dos termos",
          body: "Ao se cadastrar e utilizar a Lexia, você decla ter lido e aceitado integralmente estes Termos de Uso, bem como nossa Política de Privacidade.",
        },
        {
          heading: "2. Conta e responsabilidade",
          body: "Você é responsável pela veracidade dos dados fornecidos no cadastro e pela guarda de suas credenciais. O uso indevido da conta é de responsabilidade do titular.",
          grid: [
            { title: 'Dados verídicos', description: 'Mantenha suas informações sempre atualizadas.', icon: UserCheck },
            { title: 'Segurança da conta', description: 'Não compartilhe sua senha com terceiros.', icon: ShieldCheck },
          ],
        },
        {
          heading: "3. Uso permitido",
          body: "A Lexia deve ser utilizada para fins jurídicos lícitos. É proibido o uso da plataforma para atividades fraudulentas, ilegais ou que violem direitos de terceiros.",
          grid: [
            { title: 'Uso lícito', description: 'Apenas atividades jurídicas e legais.', icon: Scale },
            { title: 'Conformidade', description: 'Cumpra a legislação brasileira aplicável.', icon: FileText },
          ],
        },
        {
          heading: "4. Faturamento e cancelamento",
          body: "Os planos são cobrados mensalmente ou anualmente, conforme a opção escolhida. Você pode cancelar a qualquer tempo, mantendo o acesso até o fim do ciclo já pago.",
          grid: [
            { title: 'Ciclo de cobrança', description: 'Mensal ou anual, conforme o plano.', icon: Clock },
            { title: 'Cancelamento', description: 'Sem multa; acesso mantido até o fim do ciclo.', icon: FileText },
          ],
        },
        {
          heading: "5. Propriedade intelectual",
          body: "A plataforma, o código, as marcas e o conteúdo da Lexia são protegidos por direitos autorais e demais leis de propriedade intelectual. Você retém a propriedade dos dados que cadastra.",
        },
        {
          heading: "6. Suspensão e encerramento",
          body: "Podemos suspender ou encerrar contas que violem estes Termos, mediante aviso prévio, ressalvadas as hipóteses legais.",
        },
        {
          heading: "7. Alterações",
          body: "Estes Termos podem ser atualizados periodicamente. Notificaremos os usuários sobre mudanças relevantes com antecedência mínima de 30 dias.",
          grid: [
            { title: 'Vigência', description: 'Termos em vigor desde 19/07/2026.', icon: Clock },
            { title: 'Jurisdição', description: 'Fica eleito o foro de São Paulo/SP.', icon: Globe },
          ],
        },
      ]}
      related={[
        { label: 'Privacidade', href: '/privacidade' },
        { label: 'LGPD', href: '/lgpd' },
        { label: 'Cookies', href: '/cookies' },
      ]}
    />
  );
}
