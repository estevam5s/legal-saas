'use client';

import React, { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import { PageHeader } from '@/components/dashboard/ui';

export type TabDef = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

export type TabbedPageProps = {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  tabs: TabDef[];
  children: (activeTab: string) => React.ReactNode;
};

export function TabbedPage({ title, description, actions, tabs, children }: TabbedPageProps) {
  const [active, setActive] = useState(tabs[0].id);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({
      targets: '[data-tab-content] > *',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 450,
      delay: anime.stagger(50),
      easing: 'easeOutCubic',
    });
  }, [active]);

  return (
    <div>
      <PageHeader title={title} description={description} actions={actions} />

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-6 bg-white p-1.5 rounded-xl border border-[#e7e5e4] overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all ${
              active === tab.id
                ? 'bg-[#292524] text-white shadow-sm'
                : 'text-[#4e4e4e] hover:bg-[#f0efed]'
            }`}
          >
            {tab.icon && <tab.icon className="w-4 h-4" />}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div ref={contentRef} data-tab-content key={active}>
        {children(active)}
      </div>
    </div>
  );
}

export function Grid({ cols = 3, children }: { cols?: number; children: React.ReactNode }) {
  const colClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  }[cols] || 'grid-cols-3';
  return <div className={`grid ${colClass} gap-4`}>{children}</div>;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  color = 'text-[#292524]',
  bg = 'bg-[#f0efed]',
  trend,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color?: string;
  bg?: string;
  trend?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#e7e5e4] p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        {trend && <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md ml-auto">{trend}</span>}
      </div>
      <div className="text-[22px] font-semibold text-[#0c0a09] leading-none">{value}</div>
      <div className="text-[12px] text-[#777169] mt-1">{label}</div>
    </div>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className = '',
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-white rounded-2xl border border-[#e7e5e4] ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0efed]">
          {title && <h3 className="text-[15px] font-semibold text-[#0c0a09]">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Table({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#e7e5e4] bg-[#fafafa]">
            {headers.map((h, i) => (
              <th key={i} className="text-left text-[12px] font-semibold text-[#777169] uppercase tracking-wider px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[#f0efed] hover:bg-[#fafafa] transition-colors">
              {row.map((cell, j) => <td key={j} className="px-4 py-3.5">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[#f0efed] flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-[#a8a29e]" />
      </div>
      <h3 className="text-[15px] font-semibold text-[#0c0a09]">{title}</h3>
      {description && <p className="text-[13px] text-[#777169] mt-1 max-w-[320px]">{description}</p>}
    </div>
  );
}
