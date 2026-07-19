'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Scale,
  FileText,
  CheckSquare,
  FileSignature,
  Landmark,
  FolderArchive,
  ShieldCheck,
  Wallet,
  CalendarClock,
  BarChart3,
  Settings,
  Bell,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  LogOut,
  HelpCircle,
  Moon,
  Search,
  Sparkles,
  X,
  ChevronRight,
} from 'lucide-react';

type NavItem = { label: string; href: string; icon: React.ElementType; badge?: string };
type NavSection = { title: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    title: 'Geral',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Agenda', href: '/dashboard/agenda', icon: CalendarClock },
      { label: 'Notificações', href: '/dashboard/notificacoes', icon: Bell, badge: '8' },
    ],
  },
  {
    title: 'Gestão Jurídica',
    items: [
      { label: 'Clientes', href: '/dashboard/clientes', icon: Users },
      { label: 'Processos', href: '/dashboard/processos', icon: Scale, badge: '248' },
      { label: 'Contratos', href: '/dashboard/contratos', icon: FileText },
      { label: 'Tarefas', href: '/dashboard/tarefas', icon: CheckSquare, badge: '14' },
      { label: 'Equipe', href: '/dashboard/equipe', icon: Users },
    ],
  },
  {
    title: 'Módulos',
    items: [
      { label: 'Assinaturas', href: '/dashboard/assinaturas', icon: FileSignature, badge: '12' },
      { label: 'Certificados', href: '/dashboard/certificados', icon: FileSignature },
      { label: 'Licitações', href: '/dashboard/licitacoes', icon: Landmark, badge: '5' },
      { label: 'Documentos', href: '/dashboard/documentos', icon: FolderArchive },
      { label: 'LGPD', href: '/dashboard/lgpd', icon: ShieldCheck },
    ],
  },
  {
    title: 'Financeiro & Relatórios',
    items: [
      { label: 'Financeiro', href: '/dashboard/financeiro', icon: Wallet },
      { label: 'Relatórios', href: '/dashboard/relatorios', icon: BarChart3 },
    ],
  },
  {
    title: 'Sistema',
    items: [
      { label: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
      { label: 'Ajuda', href: '/dashboard/ajuda', icon: HelpCircle },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('lexia-sidebar');
    if (saved) setCollapsed(saved === 'collapsed');
  }, []);

  useEffect(() => {
    localStorage.setItem('lexia-sidebar', collapsed ? 'collapsed' : 'expanded');
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen z-50 bg-[#0c0a09] text-white flex flex-col transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-[260px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#1c1917] shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4 text-[#0c0a09]" />
            </div>
            {!collapsed && (
              <span
                className="text-[18px] font-semibold tracking-tight whitespace-nowrap"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 400 }}
              >
                Lexia
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden w-7 h-7 rounded-md flex items-center justify-center text-[#a8a29e] hover:text-white hover:bg-[#1c1917] transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex w-7 h-7 rounded-md items-center justify-center text-[#a8a29e] hover:text-white hover:bg-[#1c1917] transition-colors"
            aria-label="Alternar sidebar"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        {/* Quick action */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-gradient-to-r from-[#292524] to-[#3f3a34] text-white text-[13px] font-medium hover:from-[#3f3a34] hover:to-[#57534e] transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span className="flex-1">Novo processo</span>
              <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded">N</kbd>
            </Link>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 sidebar-scroll">
          {navSections.map((section) => (
            <div key={section.title} className="mb-5">
              {!collapsed && (
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#57534e] px-3 mb-2">
                  {section.title}
                </h3>
              )}
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group flex items-center gap-3 px-3 py-2 rounded-lg text-[14px] font-medium transition-all relative ${
                        active
                          ? 'bg-white text-[#0c0a09]'
                          : 'text-[#a8a29e] hover:text-white hover:bg-[#1c1917]'
                      } ${collapsed ? 'justify-center' : ''}`}
                      title={collapsed ? item.label : undefined}
                    >
                      {active && !collapsed && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-white rounded-r-full" />
                      )}
                      <item.icon className="w-[18px] h-[18px] shrink-0" />
                      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                      {!collapsed && item.badge && (
                        <span
                          className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${
                            active ? 'bg-[#0c0a09] text-white' : 'bg-[#1c1917] text-[#a8a29e]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {collapsed && item.badge && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="border-t border-[#1c1917] p-3 shrink-0">
          <div
            className={`flex items-center gap-3 p-2 rounded-lg hover:bg-[#1c1917] transition-colors cursor-pointer ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#57534e] to-[#292524] flex items-center justify-center text-[12px] font-semibold shrink-0">
              RV
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold truncate">Ricardo Vieira</div>
                <div className="text-[11px] text-[#a8a29e] truncate">ricardo@vieira.adv.br</div>
              </div>
            )}
            {!collapsed && <ChevronDown className="w-4 h-4 text-[#a8a29e] shrink-0" />}
          </div>
          {!collapsed && (
            <Link
              href="/login"
              className="mt-2 flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-[#a8a29e] hover:text-white hover:bg-[#1c1917] transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sair
            </Link>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#e7e5e4] flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#f0efed] transition-colors"
              aria-label="Abrir menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            {/* Breadcrumb */}
            <div className="hidden md:flex items-center gap-1.5 text-[13px]">
              <Link href="/dashboard" className="text-[#a8a29e] hover:text-[#0c0a09] transition-colors">
                Dashboard
              </Link>
              {pathname !== '/dashboard' && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-[#a8a29e]" />
                  <span className="font-medium text-[#0c0a09] capitalize">
                    {pathname.split('/').pop()}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f5f5f5] border border-[#e7e5e4] w-72">
              <Search className="w-4 h-4 text-[#a8a29e]" />
              <input
                type="text"
                placeholder="Buscar processos, clientes..."
                className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#a8a29e]"
              />
              <kbd className="text-[10px] text-[#a8a29e] bg-white border border-[#e7e5e4] rounded px-1.5 py-0.5">
                ⌘K
              </kbd>
            </div>
            <button
              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#f0efed] transition-colors"
              aria-label="Tema"
            >
              <Moon className="w-[18px] h-[18px] text-[#4e4e4e]" />
            </button>
            <button
              className="relative w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#f0efed] transition-colors"
              aria-label="Notificações"
            >
              <Bell className="w-[18px] h-[18px] text-[#4e4e4e]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <div className="w-px h-6 bg-[#e7e5e4] mx-1" />
            <div className="flex items-center gap-2.5 pr-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#57534e] to-[#292524] flex items-center justify-center text-[12px] font-semibold text-white">
                RV
              </div>
              <div className="hidden md:block">
                <div className="text-[13px] font-semibold text-[#0c0a09] leading-tight">Ricardo Vieira</div>
                <div className="text-[11px] text-[#777169]">Sócio</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
