'use client';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

export default function ScrollReveal({ children, className, style }: {
  children: ReactNode;
  className: string;
  style?: CSSProperties;
}) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      return;
    }

    element.classList.add('is-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove('is-pending');
      element.classList.add('is-visible');
      observer.unobserve(element);
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section ref={section} className={`scroll-reveal ${className}`} style={style}>{children}</section>;
}
