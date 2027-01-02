'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Scale, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Módulos', href: '#modulos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Sobre', href: '#sobre' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-[#e7e5e4] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#292524] flex items-center justify-center">
            <Scale className="w-4 h-4 text-white" />
          </div>
          <span
            className="text-[18px] font-semibold tracking-tight text-[#0c0a09]"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 400 }}
          >
            Lexia
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-[15px] font-medium text-[#777169] hover:text-[#0c0a09] transition-colors rounded-full hover:bg-[#f0efed]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#login"
            className="text-[15px] font-medium text-[#292524] hover:text-[#0c0a09] transition-colors px-4 py-2"
          >
            Entrar
          </a>
          <a href="#comecar" className="btn-primary text-[14px]">
            Começar grátis
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-[#f0efed] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#e7e5e4] px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-3 text-[15px] font-medium text-[#4e4e4e] hover:text-[#0c0a09] border-b border-[#f0efed] last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-4">
            <a href="#login" className="btn-outline flex-1 justify-center text-[14px]">
              Entrar
            </a>
            <a href="#comecar" className="btn-primary flex-1 justify-center text-[14px]">
              Começar grátis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
