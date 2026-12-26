import React, { type ReactNode, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton } from '@/shared/ui/WhatsApp/WhatsAppButton';
import { SEO } from '@/shared/ui/SEO/SEO';
import { StructuredData } from '@/shared/ui/SEO/StructuredData';
import '../styles/ited.css';

interface PageLayoutProps {
  children: ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const [isIframe, setIsIframe] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsIframe(window !== window.top);
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, [location.key, location.hash]);

  return (
    <div className="ited flex flex-col min-h-screen font-sans text-slate-100 antialiased selection:bg-accent/30 selection:text-white">
      <SEO />
      <StructuredData />
      {!isIframe && <Header />}
      <main id="conteudo" tabIndex={-1} className="flex-grow">
        {children}
      </main>
      {!isIframe && <Footer />}
      {location.pathname !== '/' && location.pathname !== '/galeria' && <WhatsAppButton />}
    </div>
  );
};

