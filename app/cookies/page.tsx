'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Cookie, Settings, Eye, Lock, Clock, FileText } from 'lucide-react';

export default function CookiesPage() {
  return (
    <FooterPage
      badge="Legal"
      title="Política de cookies"
      lead="Usamos cookies para melhorar sua experiência na Lexia, lembrar suas preferências e analisar o desempenho da plataforma. Aqui explicamos quais usamos e por quê."
      sections={[
        {
          heading: "1. O que são cookies",
          body: "Cookies são pequenos arquivos de texto armazenados no seu navegador. Eles permitem que o site lembre suas ações e preferências ao longo do tempo.",
        },
        {
          heading: "2. Tipos que utilizamos",
          body: "Classificamos os cookies conforme sua finalidade.",
          grid: [
            { title: 'Essenciais', description: 'Necessários para o login e funcionamento da plataforma.', icon: Lock },
            { title: 'Preferências', description: 'Lembram suas escolhas de tema e idioma.', icon: Settings },
            { title: 'Analíticos', description: 'Ajudam-nos a entender como a plataforma é usada.', icon: Eye },
          ],
        },
        {
          heading: "3. Como gerenciar",
          body: "Você pode aceitar, recusar ou limpar cookies a qualquer momento nas configurações do seu navegador.",
          grid: [
            { title: 'Configurações do navegador', description: 'Cada navegador oferece opções para gerenciar cookies.', icon: Settings },
            { title: 'Cookies essenciais', description: 'Não podem ser desativados, pois são necessários ao serviço.', icon: Lock },
          ],
        },
        {
          heading: "4. Atualizações",
          body: "Esta política pode ser atualizada. Mudanças relevantes serão comunicadas com antecedência.",
          grid: [
            { title: 'Vigência', description: 'Política em vigor desde 19/07/2026.', icon: Clock },
            { title: 'Contato', description: 'Dúvidas: privacidade@lexia.app.', icon: FileText },
          ],
        },
      ]}
      related={[
        { label: 'Privacidade', href: '/privacidade' },
        { label: 'LGPD', href: '/lgpd' },
        { label: 'Termos de uso', href: '/termos-de-uso' },
      ]}
    />
  );
}
