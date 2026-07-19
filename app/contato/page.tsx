'use client';

import FooterPage from '@/components/landing/FooterPage';
import { Mail, Phone, MapPin, MessageSquare, Clock, Headphones } from 'lucide-react';

export default function ContatoPage() {
  return (
    <FooterPage
      badge="Contato"
      title="Fale com o time da Lexia"
      lead="Seja para tirar dúvidas, agendar uma demonstração, falar com vendas ou com o suporte — estamos aqui para ajudar. Responderemos em até 24 horas úteis."
      sections={[
        {
          heading: 'Canais de atendimento',
          body: 'Escolha o canal mais adequado para o seu pedido.',
          grid: [
            { title: 'Vendas', description: 'vendas@lexia.app — demonstrações e propostas comerciais.', icon: Mail },
            { title: 'Suporte', description: 'suporte@lexia.app — ajuda com a plataforma e tickets técnicos.', icon: Headphones },
            { title: 'Parcerias', description: 'parceiros@lexia.app — programas de parceiros e consultores.', icon: MessageSquare },
            { title: 'Imprensa', description: 'imprensa@lexia.app — assessoria de comunicação e entrevistas.', icon: Mail },
          ],
        },
        {
          heading: 'Onde estamos',
          body: 'Escritório em São Paulo com atendimento remoto para todo o Brasil.',
          grid: [
            { title: 'São Paulo', description: 'Av. Paulista, 1000 — 10º andar, Bela Vista, São Paulo - SP.', icon: MapPin },
            { title: 'Telefone', description: '+55 11 4000-0000 — seg. a sex., das 9h às 18h.', icon: Phone },
            { title: 'Horário', description: 'Atendimento das 9h às 18h, de segunda a sexta.', icon: Clock },
            { title: 'WhatsApp', description: 'Atendimento via WhatsApp Business para clientes.', icon: MessageSquare },
          ],
        },
      ]}
      cta={{ title: 'Prefere agendar uma demonstração?', description: 'Em 30 minutos mostramos a plataforma adaptada ao seu escritório.', button: 'Agendar demonstração', href: '/login' }}
      related={[
        { label: 'Central de ajuda', href: '/central-de-ajuda' },
        { label: 'Parceiros', href: '/parceiros' },
        { label: 'Carreiras', href: '/carreiras' },
      ]}
    />
  );
}
