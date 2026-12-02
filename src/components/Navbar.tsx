import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { ManoAManoMark } from './BrandVisuals';
import { APK_DOWNLOAD_PATH, useApkAvailability } from '../useApkAvailability';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: '¿Qué es De Mano en Mano?', href: '#que-es' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Preguntas frecuentes', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { apkAvailable } = useApkAvailability();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1B4332]/10 shadow-xs'
          : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-[#1B4332] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-lg"
        >
          <ManoAManoMark className="w-8 h-8 shrink-0" />
          <span className="text-lg font-bold tracking-tight">De Mano en Mano</span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#343A40] hover:text-[#1B4332] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#2D6A4F] hover:after:w-full after:transition-all after:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={apkAvailable ? APK_DOWNLOAD_PATH : '#descargar'}
            download={apkAvailable ? 'de-mano-en-mano.apk' : undefined}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Descargar aplicación</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#1B4332] hover:bg-[#D8F3DC]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-[#FFFFFF] border-t border-[#1B4332]/10 px-4 pt-3 pb-5 shadow-md max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-[#343A40] hover:bg-[#FAF8F5] hover:text-[#1B4332] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={apkAvailable ? APK_DOWNLOAD_PATH : '#descargar'}
              download={apkAvailable ? 'de-mano-en-mano.apk' : undefined}
              onClick={handleNavClick}
              className="mt-3 min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1B4332] text-white text-base font-semibold hover:bg-[#2D6A4F] transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Descargar aplicación</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
