'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import {
  Scale,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Sun,
  Moon,
  Heart,
} from 'lucide-react';

const footerSections = [
  {
    title: 'Produto',
    links: [
      { label: 'Recursos', href: '/recursos' },
      { label: 'Módulos', href: '/modulos' },
      { label: 'Planos', href: '/precos' },
      { label: 'Integrações', href: '/integracoes' },
      { label: 'Segurança', href: '/seguranca' },
      { label: 'Novidades', href: '/novidades' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós', href: '/sobre-nos' },
      { label: 'Carreiras', href: '/carreiras' },
      { label: 'Blog', href: '/blog' },
      { label: 'Imprensa', href: '/imprensa' },
      { label: 'Parceiros', href: '/parceiros' },
      { label: 'Contato', href: '/contato' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Documentação', href: '/documentacao' },
      { label: 'Central de ajuda', href: '/central-de-ajuda' },
      { label: 'API', href: '/api' },
      { label: 'Status', href: '/status' },
      { label: 'Webinars', href: '/webinars' },
      { label: 'Comunidade', href: '/comunidade' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de uso', href: '/termos-de-uso' },
      { label: 'Privacidade', href: '/privacidade' },
      { label: 'LGPD', href: '/lgpd' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'SLA', href: '/sla' },
      { label: 'Compliance', href: '/compliance' },
    ],
  },
];

const socials = [
  { icon: Mail, href: 'mailto:contato@lexia.app', label: 'E-mail' },
  { icon: Twitter, href: 'https://x.com/lexia', label: 'X' },
  { icon: Instagram, href: 'https://instagram.com/lexia', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com/company/lexia', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://facebook.com/lexia', label: 'Facebook' },
  { icon: Youtube, href: 'https://youtube.com/@lexia', label: 'YouTube' },
];

function handleScrollTop() {
  window.scroll({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  const { theme, setTheme } = useTheme();
  const [showTop, setShowTop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const underline = 'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform';

  return (
    <footer className="relative bg-[#0c0a09] text-white border-t border-[#1c1917]">
      {/* Brand + description */}
      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-0 md:flex md:items-center md:justify-center md:gap-6">
        <Link href="/" className="flex items-center justify-center gap-2.5 mb-6 md:mb-0">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
            <Scale className="w-4.5 h-4.5 text-[#0c0a09]" />
          </div>
          <span
            className="text-[22px] font-semibold tracking-tight"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 400 }}
          >
            Lexia
          </span>
        </Link>
        <p className="text-[13px] leading-[1.7] text-[#a8a29e] max-w-[520px] text-center md:text-left">
          O ecossistema jurídico completo para escritórios modernos. Gestão de processos,
          assinaturas digitais, licitações, documentos e conformidade LGPD em uma só plataforma.
        </p>
      </div>

      {/* Dotted divider */}
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="border-b border-dotted border-[#292524]" />
      </div>

      {/* Link sections */}
      <div className="mx-auto max-w-[1200px] px-6 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-[12px] font-semibold uppercase tracking-[0.96px] text-white mb-4">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                {section.links.map((link) => (
                  <li key={link.href} className="flow-root">
                    <Link
                      href={link.href}
                      className="group inline-flex items-center text-[13px] text-[#a8a29e] hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-white mr-0 group-hover:mr-2 transition-all duration-200 overflow-hidden" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Dotted divider */}
      <div className="mx-auto max-w-[1200px] px-6 pb-10">
        <div className="border-b border-dotted border-[#292524]" />
      </div>

      {/* Contact info */}
      <div className="mx-auto max-w-[1200px] px-6 pb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
          <div className="flex flex-col gap-2 text-[13px] text-[#a8a29e]">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#57534e]" /> contato@lexia.app
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#57534e]" /> +55 11 4000-0000
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#57534e]" /> Av. Paulista, 1000 — São Paulo, SP
            </span>
          </div>
        </div>
      </div>

      {/* Social + theme toggle */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3 px-6">
          {socials.map((s) => (
            <Link
              key={s.label}
              aria-label={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className={underline + ' text-[#a8a29e] hover:text-white hover:border-white hover:bg-[#1c1917]'}
            >
              <s.icon className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          ))}
        </div>

        {/* Theme toggle (footer.md style) */}
        {mounted && (
          <div className="flex items-center justify-center px-6">
            <div className="flex items-center rounded-full border border-dotted border-[#292524]">
              <button
                onClick={() => setTheme('light')}
                className={`mr-3 rounded-full p-2 transition-colors ${
                  theme === 'light' ? 'bg-white text-[#0c0a09]' : 'text-[#a8a29e] hover:text-white'
                }`}
                aria-label="Tema claro"
              >
                <Sun className="h-5 w-5" strokeWidth={1} />
                <span className="sr-only">Claro</span>
              </button>

              <button
                onClick={handleScrollTop}
                className="text-[#a8a29e] hover:text-white transition-colors px-2"
                aria-label="Voltar ao topo"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span className="sr-only">Topo</span>
              </button>

              <button
                onClick={() => setTheme('dark')}
                className={`ml-3 rounded-full p-2 transition-colors ${
                  theme === 'dark' ? 'bg-white text-[#0c0a09]' : 'text-[#a8a29e] hover:text-white'
                }`}
                aria-label="Tema escuro"
              >
                <Moon className="h-5 w-5" strokeWidth={1} />
                <span className="sr-only">Escuro</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-[1200px] px-6 mt-10 mb-10 flex flex-col items-center justify-center gap-1 text-center text-[12px] text-[#a8a29e]">
        <div className="flex flex-row items-center justify-center gap-1">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Lexia Tecnologia Ltda.</span>
          <span className="mx-1">·</span>
          <span>Feito com</span>
          <Heart className="text-red-500 mx-1 h-3.5 w-3.5 animate-pulse" />
          <span>no Brasil</span>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <Link href="/termos-de-uso" className="hover:text-white transition-colors">Termos</Link>
          <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
          <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Sistemas operacionais
          </span>
        </div>
      </div>

      {/* Floating scroll-to-top */}
      <button
        onClick={handleScrollTop}
        aria-label="Voltar ao topo"
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#292524] text-white flex items-center justify-center shadow-lg transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        } hover:bg-white hover:text-[#0c0a09]`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
