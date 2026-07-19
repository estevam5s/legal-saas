'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: 'A Lexia transformou completamente a forma como gerenciamos o escritório. Reduzimos em 60% o tempo gasto com tarefas administrativas.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Ricardo Vieira',
    role: 'Sócio fundador, Vieira & Associados',
  },
  {
    text: 'O módulo de assinaturas digitais sozinho já justifica o investimento. Nossos clientes adoram a praticidade.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Carolina Mendonça',
    role: 'Mendonça Advogados',
  },
  {
    text: 'O controle de prazos processuais com alertas automáticos nos deu uma tranquilidade que não tínhamos antes. Impossível perder um prazo agora.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Felipe Costa',
    role: 'Costa Legal',
  },
  {
    text: 'A conformidade LGPD sempre foi um desafio. Com a Lexia, temos um dashboard de conformidade que mantém tudo sob controle.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Ana Ribeiro',
    role: 'Ribeiro Sociedade',
  },
  {
    text: 'A gestão de licitações ficou organizada e transparente. Conseguimos acompanhar todos os editais sem perder nenhum vencimento.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Bruno Almeida',
    role: 'Almeida Jurídico',
  },
  {
    text: 'Suporte excepcional e plataforma robusta. Depois de testar várias soluções, a Lexia foi a única que atendeu todas as nossas necessidades.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Juliana Pereira',
    role: 'Pereira & Filhos',
  },
  {
    text: 'A implementação foi rápida e o treinamento da equipe levou poucos dias. A interface é intuitiva até para quem não tem familiaridade com tecnologia.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Marcelo Tavares',
    role: 'Tavares Advocacia',
  },
  {
    text: 'Os relatórios gerenciais nos deram visibilidade que nunca tivemos. Hoje tomamos decisões baseadas em dados reais do escritório.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dra. Patrícia Lima',
    role: 'Lima Advogados',
  },
  {
    text: 'O suporte responde em minutos e resolve de verdade. Sentimos que é uma empresa que se importa com os clientes.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Dr. Gustavo Nunes',
    role: 'Nunes Sociedade',
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

function TestimonialsColumn({
  className,
  testimonials,
  duration = 15,
}: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[...new Array(2).fill(0)].map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${index}-${i}`}
                aria-hidden={index === 1 ? 'true' : 'false'}
                tabIndex={index === 1 ? -1 : 0}
                whileHover={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                whileFocus={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                className="p-8 rounded-3xl border border-[#e7e5e4] shadow-lg shadow-black/5 max-w-xs w-full bg-white transition-all duration-300 cursor-default select-none group focus:outline-none focus:ring-2 focus:ring-[#292524]/30"
              >
                <blockquote className="m-0 p-0">
                  <p className="text-[#4e4e4e] leading-relaxed font-normal m-0 transition-colors duration-300 text-[14px]">
                    {text}
                  </p>
                  <footer className="flex items-center gap-3 mt-6">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={`Foto de ${name}`}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-[#f0efed] group-hover:ring-[#292524]/30 transition-all duration-300 ease-in-out"
                    />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic tracking-tight leading-5 text-[#0c0a09] transition-colors duration-300 text-[14px]">
                        {name}
                      </cite>
                      <span className="text-[13px] leading-5 tracking-tight text-[#a8a29e] mt-0.5 transition-colors duration-300">
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))}
      </motion.ul>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#f5f5f5] py-24 relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.8 },
        }}
        className="container px-4 z-10 mx-auto"
      >
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
          <div className="flex justify-center">
            <div className="border border-[#d6d3d1] py-1 px-4 rounded-full text-[11px] font-semibold tracking-wide uppercase text-[#777169] bg-white/50 transition-colors">
              Depoimentos
            </div>
          </div>

          <h2
            id="testimonials-heading"
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-6 text-center text-[#0c0a09]"
            style={{ fontFamily: 'EB Garamond, serif', fontWeight: 300 }}
          >
            O que nossos clientes dizem
          </h2>
          <p className="text-center mt-5 text-[#777169] text-[16px] leading-relaxed max-w-sm transition-colors">
            Mais de 2.500 escritórios já transformaram sua gestão com a Lexia.
          </p>
        </div>

        <div
          className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden"
          role="region"
          aria-label="Depoimentos em rolagem"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
}
