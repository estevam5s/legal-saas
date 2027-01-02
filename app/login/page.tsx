'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import anime from 'animejs';
import { Scale, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    const tl = anime.timeline({ easing: 'easeOutCubic', duration: 700 });
    tl.add({
      targets: '[data-login="logo"]',
      opacity: [0, 1],
      translateY: [-12, 0],
      duration: 500,
    })
      .add({
        targets: '[data-login="title"]',
        opacity: [0, 1],
        translateY: [16, 0],
      }, '-=300')
      .add({
        targets: '[data-login="field"]',
        opacity: [0, 1],
        translateY: [16, 0],
        delay: anime.stagger(100),
      }, '-=400')
      .add({
        targets: '[data-login="submit"]',
        opacity: [0, 1],
        translateY: [12, 0],
      }, '-=300')
      .add({
        targets: '[data-login="hint"]',
        opacity: [0, 1],
        translateY: [8, 0],
      }, '-=300');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');

    if (email === 'usuario@usuario.com' && password === 'usuario123') {
      setLoading(true);
      setSuccess(true);
      setTimeout(() => {
        router.push('/dashboard');
      }, 800);
    } else {
      setError('Credenciais inválidas. Verifique seu e-mail e senha.');
    }
  };

  const fillDemo = () => {
    setEmail('usuario@usuario.com');
    setPassword('usuario123');
    setError('');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-[400px]">
          {/* Logo */}
          <a href="/" data-login="logo" style={{ opacity: 0 }} className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 rounded-xl bg-[#292524] flex items-center justify-center">
              <Scale className="w-4.5 h-4.5 text-white" />
            </div>
            <span
              className="text-[22px] font-semibold tracking-tight text-[#0c0a09]"
              style={{ fontFamily: 'EB Garamond, serif', fontWeight: 400 }}
            >
              Lexia
            </span>
          </a>

          {/* Title */}
          <div data-login="title" style={{ opacity: 0 }} className="mb-8">
            <h1 className="text-[28px] font-semibold text-[#0c0a09] tracking-tight">
              Bem-vindo de volta
            </h1>
            <p className="text-[14px] text-[#777169] mt-1">
              Acesse sua conta para continuar
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-[13px] text-red-700 animate-fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-[13px] text-emerald-700 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Login realizado! Redirecionando...
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div data-login="field" style={{ opacity: 0 }}>
              <label className="text-[13px] font-medium text-[#292524] block mb-1.5">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a8a29e]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524] focus:ring-2 focus:ring-[#292524]/10 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div data-login="field" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] font-medium text-[#292524]">
                  Senha
                </label>
                <a href="#" className="text-[12px] font-medium text-[#777169] hover:text-[#0c0a09] transition-colors">
                  Esqueceu a senha?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a8a29e]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[#e7e5e4] text-[14px] outline-none focus:border-[#292524] focus:ring-2 focus:ring-[#292524]/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a8a29e] hover:text-[#0c0a09] transition-colors"
                  aria-label="Mostrar senha"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div data-login="field" style={{ opacity: 0 }} className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-[#e7e5e4] accent-[#292524]" />
              <label htmlFor="remember" className="text-[13px] text-[#4e4e4e]">
                Manter conectado
              </label>
            </div>

            {/* Submit */}
            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button
              data-login="submit"
              style={{ opacity: 0 }}
              type="submit"
              disabled={loading}
              className="btn-primary text-[15px] justify-center py-3 disabled:opacity-60"
            >
              {loading ? 'Entrando...' : 'Entrar'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Demo hint */}
          <div data-login="hint" style={{ opacity: 0 }} className="mt-6 p-4 rounded-xl bg-[#f5f5f5] border border-[#e7e5e4]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-semibold text-[#292524] uppercase tracking-wider">
                Acesso de demonstração
              </span>
              <button
                onClick={fillDemo}
                className="text-[12px] font-medium text-white bg-[#292524] px-2.5 py-1 rounded-md hover:bg-[#0c0a09] transition-colors"
              >
                Preencher
              </button>
            </div>
            <div className="flex flex-col gap-1 text-[12px] text-[#777169]">
              <span>E-mail: <span className="font-mono text-[#0c0a09]">usuario@usuario.com</span></span>
              <span>Senha: <span className="font-mono text-[#0c0a09]">usuario123</span></span>
            </div>
          </div>

          {/* Sign up */}
          <p className="text-center text-[13px] text-[#777169] mt-6">
            Não tem uma conta?{' '}
            <a href="#comecar" className="font-semibold text-[#0c0a09] hover:underline">
              Comece grátis
            </a>
          </p>
        </div>
      </div>

      {/* Right — visual */}
      <div className="hidden lg:flex flex-1 bg-[#0c0a09] relative overflow-hidden">
        {/* Atmospheric orbs */}
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#1c1917] blur-[80px] animate-orb-drift" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#292524] blur-[100px] animate-orb-drift" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 flex flex-col justify-center px-16 max-w-[520px]">
          <h2
            className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.02em] text-white mb-5"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            O ecossistema jurídico completo para o seu escritório
          </h2>
          <p className="text-[16px] text-[#a8a29e] leading-[1.6] mb-8">
            Gestão de processos, assinaturas digitais, licitações, documentos e LGPD
            em uma única plataforma.
          </p>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '2.500+', label: 'Escritórios' },
              { value: '1.2M', label: 'Processos' },
              { value: '98%', label: 'Retenção' },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-[28px] leading-none text-white"
                  style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
                >
                  {s.value}
                </div>
                <div className="text-[12px] text-[#a8a29e] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
