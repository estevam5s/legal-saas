'use client';

import React, { useEffect, useState } from 'react';
import anime from 'animejs';
import { PageHeader, Card } from '@/components/dashboard/ui';
import { Search, Book, Video, MessageSquare, Mail, ChevronRight } from 'lucide-react';

const categorias = [
  { titulo: 'Primeiros passos', desc: 'Configure sua conta e comece a usar', icon: Book, artigos: 12 },
  { titulo: 'Gestão de processos', desc: 'Cadastre e acompanhe processos', icon: Book, artigos: 18 },
  { titulo: 'Assinaturas digitais', desc: 'Fluxos de assinatura e certificados', icon: Book, artigos: 9 },
  { titulo: 'Licitações', desc: 'Editais, propostas e resultados', icon: Book, artigos: 7 },
  { titulo: 'Documentos', desc: 'Upload, OCR e versionamento', icon: Book, artigos: 14 },
  { titulo: 'LGPD', desc: 'Conformidade e privacidade', icon: Book, artigos: 11 },
];

const faqs = [
  { q: 'Como cadastro um novo processo?', a: 'Vá em Processos > Novo processo e preencha os dados do cliente, área e instância.' },
  { q: 'Como configuro alertas de prazos?', a: 'Em Configurações > Notificações, ative os alertas de prazos processuais.' },
  { q: 'A assinatura digital tem validade jurídica?', a: 'Sim, seguimos a MP 2.200-2 e Lei 14.063/2020 com registro de IP e auditoria.' },
  { q: 'Como exporto relatórios?', a: 'Em Relatórios, selecione o período e clique em Exportar.' },
];

export default function AjudaPage() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    anime({
      targets: '[data-card]',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 500,
      delay: anime.stagger(70),
      easing: 'easeOutCubic',
    });
  }, []);

  return (
    <div>
      <PageHeader title="Central de Ajuda" description="Encontre respostas e tire dúvidas" />

      {/* Search */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#f5f5f5] border border-[#e7e5e4]">
          <Search className="w-5 h-5 text-[#a8a29e]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que você procura?"
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#a8a29e]"
          />
        </div>
      </Card>

      {/* Categories */}
      <h3 className="text-[14px] font-semibold text-[#0c0a09] mb-3">Categorias</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {categorias.map((c) => (
          <Card key={c.titulo} data-card className="p-5 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f0efed] flex items-center justify-center shrink-0">
                <c.icon className="w-5 h-5 text-[#292524]" />
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] font-semibold text-[#0c0a09]">{c.titulo}</h4>
                <p className="text-[12px] text-[#777169] mt-0.5">{c.desc}</p>
                <span className="text-[11px] text-[#a8a29e] mt-2 block">{c.artigos} artigos</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#a8a29e]" />
            </div>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <h3 className="text-[14px] font-semibold text-[#0c0a09] mb-3">Perguntas frequentes</h3>
      <Card className="divide-y divide-[#f0efed]">
        {faqs.map((f, i) => (
          <details key={i} className="p-4 group">
            <summary className="flex items-center justify-between cursor-pointer text-[14px] font-semibold text-[#0c0a09] list-none">
              {f.q}
              <ChevronRight className="w-4 h-4 text-[#a8a29e] group-open:rotate-90 transition-transform" />
            </summary>
            <p className="text-[13px] text-[#777169] mt-3 pl-1">{f.a}</p>
          </details>
        ))}
      </Card>

      {/* Contact */}
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><MessageSquare className="w-6 h-6 text-blue-600" /></div>
          <div className="flex-1">
            <h4 className="text-[14px] font-semibold text-[#0c0a09]">Chat ao vivo</h4>
            <p className="text-[12px] text-[#777169]">Seg-Sex, 9h às 18h</p>
          </div>
          <button className="btn-primary text-[13px]">Iniciar</button>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center"><Mail className="w-6 h-6 text-emerald-600" /></div>
          <div className="flex-1">
            <h4 className="text-[14px] font-semibold text-[#0c0a09]">E-mail</h4>
            <p className="text-[12px] text-[#777169]">suporte@lexia.app</p>
          </div>
          <button className="btn-primary text-[13px]">Enviar</button>
        </Card>
      </div>
    </div>
  );
}
