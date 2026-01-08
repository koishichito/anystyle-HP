import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { SectionId } from '../types';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { isDark, toggleTheme, label: themeLabel } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const handleNavigation = (id: string) => {
    setMobileMenuOpen(false);

    if (id === SectionId.PORTFOLIO) {
      navigate('/portfolio');
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { label: '理念', id: SectionId.ABOUT },
    { label: 'プロフィール', id: SectionId.PROFILE },
    { label: 'ポートフォリオ', id: SectionId.PORTFOLIO },
    { label: '写真事業', id: SectionId.PHOTO },
    { label: 'AI事業', id: SectionId.AI },
    { label: 'お問い合わせ', id: SectionId.CONTACT },
  ];

  const sectionIdsForSpy = useMemo(
    () => [SectionId.HERO, SectionId.ABOUT, SectionId.PROFILE, SectionId.PHOTO, SectionId.AI, SectionId.CONTACT],
    []
  );
  const activeSection = useActiveSection(sectionIdsForSpy);

  const activeNavId = useMemo(() => {
    if (location.pathname === '/portfolio') return SectionId.PORTFOLIO;
    return activeSection;
  }, [activeSection, location.pathname]);

  return (
    <>
      <a href="#main" className="skip-link">本文へスキップ</a>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-canvas/85 backdrop-blur-md py-3 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.45)] border-b border-line'
          : 'bg-transparent py-5'
          }`}
        aria-label="グローバルナビゲーション"
      >
        <div className="mx-auto max-w-7xl px-6 flex justify-between items-center">
          <button
            type="button"
            className="flex items-center gap-3 group"
            onClick={() => handleNavigation(SectionId.HERO)}
            aria-label="トップへ戻る"
          >
            <img
              src="/images/logo.png"
              alt="Any Style株式会社 ロゴ"
              className="h-9 w-9 md:h-10 md:w-10 rounded-lg shadow-sm ring-1 ring-line/20 object-cover"
              loading="eager"
              decoding="async"
            />
            <span className="text-lg md:text-xl font-serif font-bold tracking-[0.18em] text-ink group-hover:text-gold-400 transition-colors">
              Any Style
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`relative text-xs uppercase tracking-[0.22em] transition-colors font-sans ${isActive ? 'text-gold-400' : 'text-ink-muted hover:text-ink'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* CTA */}
            <button
              onClick={() => handleNavigation(SectionId.CONTACT)}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 text-black px-4 py-2 text-xs font-mono uppercase tracking-widest shadow-lg shadow-gold-500/20 hover:brightness-110 transition"
            >
              無料相談
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-ink-muted hover:text-ink"
              aria-label={`テーマ切替（現在: ${themeLabel}）`}
              title={`テーマ切替（現在: ${themeLabel}）`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-ink-muted"
              aria-label={`テーマ切替（現在: ${themeLabel}）`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-ink"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            className="md:hidden"
          >
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="fixed top-[72px] left-4 right-4 rounded-2xl bg-canvas border border-line shadow-2xl p-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeNavId === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigation(item.id)}
                      className={`text-left px-4 py-3 rounded-xl transition-colors ${isActive
                        ? 'bg-gold-500/10 text-gold-400'
                        : 'text-ink hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                    >
                      <span className="text-sm font-sans tracking-wide">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-line flex items-center justify-between">
                <button
                  onClick={() => handleNavigation(SectionId.CONTACT)}
                  className="flex-1 mr-3 rounded-xl bg-gold-500 text-black py-3 font-mono text-xs uppercase tracking-widest shadow-lg shadow-gold-500/20"
                >
                  無料相談
                </button>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-line px-4 py-3 text-ink-muted"
                >
                  閉じる
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;