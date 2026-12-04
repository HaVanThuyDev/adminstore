import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingContactWidgets } from '../common/FloatingContactWidgets';

export const PublicLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="dark min-h-screen flex flex-col bg-[#06070B] text-white relative selection:bg-[#6CE5FF]/25 selection:text-[#6CE5FF] overflow-x-hidden">
      {/* Multi-layered Midnight Obsidian Atmospheric Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 50% -10%, rgba(56, 189, 248, 0.13) 0%, transparent 62%), radial-gradient(ellipse 50% 45% at 88% 22%, rgba(99, 102, 241, 0.10) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 12% 72%, rgba(6, 182, 212, 0.08) 0%, transparent 62%)',
          }}
        />
        {/* Subtle micro dot matrix */}
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <Header />
      <main className="flex-1 pt-20 sm:pt-24 relative z-10">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingContactWidgets />
    </div>
  );
};
