'use client';

import { useAnimeScroll } from '@/hooks/use-anime-scroll';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import ClientLogos from '@/components/landing/ClientLogos';
import Stats from '@/components/landing/Stats';
import Features from '@/components/landing/Features';
import Modules from '@/components/landing/Modules';
import HowItWorks from '@/components/landing/HowItWorks';
import Differentials from '@/components/landing/Differentials';
import Testimonials from '@/components/landing/Testimonials';
import Pricing from '@/components/landing/Pricing';
import FAQ from '@/components/landing/FAQ';
import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';

export default function Home() {
  useAnimeScroll();

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <Navbar />
      <Hero />
      <ClientLogos />
      <Stats />
      <Features />
      <Modules />
      <HowItWorks />
      <Differentials />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
