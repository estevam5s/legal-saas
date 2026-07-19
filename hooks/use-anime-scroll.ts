'use client';

import { useEffect } from 'react';
import anime from 'animejs';

/**
 * Hook that uses anime.js to animate elements with `data-animate` attributes
 * when they enter the viewport. Supports staggered reveals via `data-delay`.
 *
 * Attributes:
 *  data-animate="fade-up" | "fade-in" | "scale-in" | "blur-reveal" | "slide-left" | "slide-right"
 *  data-delay="100" (ms)
 *  data-duration="800" (ms)
 */
export function useAnimeScroll() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll('[data-animate]')
    ) as HTMLElement[];

    if (elements.length === 0) return;

    // Set initial hidden state
    elements.forEach((el) => {
      const type = el.dataset.animate;
      const base: anime.AnimeParams = {
        targets: el,
        opacity: 0,
        duration: 0,
      };
      if (type === 'fade-up' || type === 'blur-reveal') base.translateY = 32;
      if (type === 'scale-in') base.scale = 0.92;
      if (type === 'slide-left') base.translateX = -32;
      if (type === 'slide-right') base.translateX = 32;
      if (type === 'blur-reveal') {
        (el as HTMLElement).style.filter = 'blur(8px)';
      }
      anime(base);
    });

    if (!('IntersectionObserver' in window)) {
      animateAll(elements);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            animateElement(el);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function animateAll(elements: HTMLElement[]) {
  elements.forEach((el, i) => {
    setTimeout(() => animateElement(el), i * 80);
  });
}

function animateElement(el: HTMLElement) {
  const type = el.dataset.animate || 'fade-up';
  const delay = parseInt(el.dataset.delay || '0', 10);
  const duration = parseInt(el.dataset.duration || '700', 10);

  const props: anime.AnimeParams = {
    targets: el,
    opacity: 1,
    duration,
    delay,
    easing: 'easeOutCubic',
  };

  if (type === 'fade-up' || type === 'blur-reveal') props.translateY = 0;
  if (type === 'scale-in') props.scale = 1;
  if (type === 'slide-left' || type === 'slide-right') props.translateX = 0;
  if (type === 'blur-reveal') {
    (el as HTMLElement).style.filter = 'blur(0px)';
    props.filter = 'blur(0px)';
  }

  anime(props);
}

/**
 * Plays a staggered entrance animation on a group of child elements.
 * Call inside useEffect after mount.
 */
export function animateStagger(
  selector: string,
  options: { delay?: number; translateY?: number; duration?: number } = {}
) {
  const { delay = 80, translateY = 24, duration = 600 } = options;
  anime({
    targets: selector,
    opacity: [0, 1],
    translateY: [translateY, 0],
    duration,
    delay: anime.stagger(delay),
    easing: 'easeOutCubic',
  });
}

/**
 * Entrance animation for hero on page load — sequential timeline.
 */
export function playHeroEntrance(selectors: string[]) {
  const timeline = anime.timeline({
    easing: 'easeOutCubic',
    duration: 700,
  });

  selectors.forEach((sel, i) => {
    timeline.add({
      targets: sel,
      opacity: [0, 1],
      translateY: [24, 0],
      delay: i === 0 ? 200 : 0,
    });
  });
}

export default useAnimeScroll;
