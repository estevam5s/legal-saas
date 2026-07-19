'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface Plan {
  name: string;
  info: string;
  price: {
    monthly: number | null;
    yearly: number | null;
  };
  features: {
    text: string;
    tooltip?: string;
  }[];
  btn: {
    text: string;
    href: string;
  };
  highlighted?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Starter',
    info: 'Para escritórios começando agora',
    price: { monthly: 149, yearly: 119 },
    features: [
      { text: 'Até 3 usuários', tooltip: 'Inclui sócios e equipe administrativa' },
      { text: 'Gestão de processos' },
      { text: 'Agenda e prazos' },
      { text: '1.000 documentos/mês' },
      { text: 'Assinaturas digitais (50/mês)' },
      { text: 'Suporte por e-mail' },
    ],
    btn: { text: 'Começar grátis', href: '/login' },
  },
  {
    name: 'Professional',
    info: 'Para escritórios em crescimento',
    price: { monthly: 349, yearly: 279 },
    features: [
      { text: 'Até 15 usuários' },
      { text: 'Todos os módulos inclusos', tooltip: 'Escritórios, Assinaturas, Licitações, Documentos e LGPD' },
      { text: 'Assinaturas ilimitadas' },
      { text: 'Documentos ilimitados' },
      { text: 'Gestão de licitações' },
      { text: 'Conformidade LGPD' },
      { text: 'Relatórios avançados' },
      { text: 'Suporte prioritário 24/7' },
    ],
    btn: { text: 'Começar grátis', href: '/login' },
    highlighted: true,
  },
  {
    name: 'Enterprise',
    info: 'Para grandes escritórios e redes',
    price: { monthly: null, yearly: null },
    features: [
      { text: 'Usuários ilimitados' },
      { text: 'Todos os recursos Professional' },
      { text: 'SSO e SAML' },
      { text: 'API dedicada' },
      { text: 'Onboarding personalizado' },
      { text: 'Gerente de conta dedicado' },
      { text: 'SLA garantito' },
      { text: 'Treinamento da equipe' },
    ],
    btn: { text: 'Falar com vendas', href: '/contato' },
  },
];

export default function Pricing() {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('yearly');

  return (
    <section id="planos" className="py-24 bg-[#f5f5f5]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mx-auto max-w-xl space-y-2 mb-10">
          <h2
            className="text-center text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#0c0a09]"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            Planos para cada etapa
          </h2>
          <p className="text-[#777169] text-center text-[15px] md:text-[16px]">
            Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser.
          </p>
        </div>

        <PricingFrequencyToggle frequency={frequency} setFrequency={setFrequency} className="mb-10" />

        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard plan={plan} key={plan.name} frequency={frequency} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingFrequencyToggle({
  frequency,
  setFrequency,
  ...props
}: React.ComponentProps<'div'> & {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
}) {
  return (
    <div
      className={cn(
        'bg-white/60 mx-auto flex w-fit rounded-full border border-[#e7e5e4] p-1',
        props.className,
      )}
      {...props}
    >
      {frequencies.map((freq) => (
        <button
          key={freq}
          onClick={() => setFrequency(freq)}
          className="relative px-5 py-1.5 text-[14px] capitalize"
        >
          <span className="relative z-10 font-medium text-[#292524]">{freq === 'monthly' ? 'Mensal' : 'Anual'}</span>
          {frequency === freq && (
            <motion.span
              layoutId="frequency"
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-[#0c0a09] absolute inset-0 z-10 rounded-full mix-blend-difference"
            />
          )}
        </button>
      ))}
    </div>
  );
}

function PricingCard({
  plan,
  className,
  frequency = frequencies[0],
  ...props
}: React.ComponentProps<'div'> & {
  plan: Plan;
  frequency?: FREQUENCY;
}) {
  const price = plan.price[frequency];

  return (
    <div
      className={cn(
        'relative flex w-full flex-col rounded-2xl border bg-white',
        plan.highlighted ? 'border-[#0c0a09] border-2 shadow-xl' : 'border-[#e7e5e4]',
        className,
      )}
      {...props}
    >
      {plan.highlighted && <BorderTrail size={120} />}

      <div
        className={cn(
          'rounded-t-2xl border-b p-6',
          plan.highlighted ? 'bg-[#fafaf9] border-[#0c0a09]' : 'bg-[#fafaf9] border-[#e7e5e4]',
        )}
      >
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          {plan.highlighted && (
            <p className="bg-white flex items-center gap-1 rounded-md border border-[#e7e5e4] px-2 py-0.5 text-[11px] font-semibold text-[#0c0a09]">
              <StarIcon className="h-3 w-3 fill-current text-[#0c0a09]" />
              Popular
            </p>
          )}
          {frequency === 'yearly' && price !== null && plan.price.monthly !== null && (
            <p className="bg-[#0c0a09] text-white flex items-center gap-1 rounded-md border border-[#0c0a09] px-2 py-0.5 text-[11px] font-semibold">
              {Math.round(((plan.price.monthly * 12 - plan.price.yearly! * 12) / plan.price.monthly / 12) * 100)}% off
            </p>
          )}
        </div>

        <div className="text-[18px] font-semibold text-[#0c0a09]">{plan.name}</div>
        <p className="text-[13px] text-[#777169] font-normal">{plan.info}</p>
        <h3 className="mt-3 flex items-end gap-1">
          {price === null ? (
            <span
              className="text-[2rem] font-bold text-[#0c0a09]"
              style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
            >
              Sob consulta
            </span>
          ) : (
            <>
              <span className="text-[12px] text-[#777169] mb-1.5">R$</span>
              <span
                className="text-[3rem] font-bold text-[#0c0a09]"
                style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
              >
                {price}
              </span>
              <span className="text-[13px] text-[#777169] mb-1.5">/mês</span>
            </>
          )}
        </h3>
      </div>

      <div className={cn('text-[#777169] space-y-3.5 px-6 py-6 text-[14px]', plan.highlighted && 'bg-white')}>
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2.5">
            <CheckCircleIcon className="text-[#0c0a09] h-4 w-4 mt-0.5 shrink-0" />
            <TooltipProvider>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <p className={cn(feature.tooltip && 'cursor-pointer border-b border-dashed border-[#a8a29e]')}>
                    {feature.text}
                  </p>
                </TooltipTrigger>
                {feature.tooltip && (
                  <TooltipContent>
                    <p>{feature.tooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>
        ))}
      </div>

      <div className={cn('mt-auto w-full border-t p-3', plan.highlighted ? 'bg-[#fafaf9] border-[#0c0a09]' : 'border-[#e7e5e4]')}>
        <Link
          href={plan.btn.href}
          className={cn(
            'w-full inline-flex items-center justify-center rounded-full px-5 py-3 text-[14px] font-semibold transition-all duration-200 hover:-translate-y-0.5',
            plan.highlighted
              ? 'bg-[#0c0a09] text-white hover:bg-[#292524] shadow-lg'
              : 'border border-[#d6d3d1] text-[#0c0a09] hover:bg-[#fafaf9]',
          )}
        >
          {plan.btn.text}
        </Link>
      </div>
    </div>
  );
}

function BorderTrail({
  className,
  size = 60,
  transition,
  delay,
  style,
}: {
  className?: string;
  size?: number;
  transition?: React.ComponentProps<typeof motion.div>['transition'];
  delay?: number;
  style?: React.CSSProperties;
}) {
  const BASE_TRANSITION = {
    repeat: Infinity,
    duration: 5,
    ease: 'linear' as const,
  };

  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <motion.div
        className={cn('absolute aspect-square bg-[#0c0a09]', className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          ...style,
        }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{ ...(transition ?? BASE_TRANSITION), delay }}
      />
    </div>
  );
}
