import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ManoAManoMark } from './BrandVisuals';
import { APK_DOWNLOAD_PATH, useApkAvailability } from '../useApkAvailability';

type LegalDoc = 'privacidad' | 'terminos' | null;
type SocialNetwork = 'Instagram' | 'Facebook' | 'TikTok';

export function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);
  const [openSocial, setOpenSocial] = useState<SocialNetwork | null>(null);
  const { apkAvailable } = useApkAvailability();

  useEffect(() => {
    if (!openDoc && !openSocial) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDoc(null);
        setOpenSocial(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openDoc, openSocial]);

  return (
    <footer className="bg-[#1B4332] text-[#FAF8F5] pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Brief Project Description */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F3DC] rounded-lg"
            >
              <ManoAManoMark className="w-9 h-9" inverted />
              <span className="text-xl font-bold tracking-tight">De Mano en Mano</span>
            </a>

            <p className="text-sm leading-relaxed text-[#D8F3DC]/90 max-w-sm">
              Plataforma digital enfocada en el comercio agrícola dominicano, creada para conectar
              directamente a productores y comerciantes locales con compradores finales.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Navegación</h3>
            <ul className="space-y-2.5 text-sm text-[#D8F3DC]/85">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#que-es" className="hover:text-white transition-colors">
                  ¿Qué es De Mano en Mano?
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-white transition-colors">
                  Cómo funciona
                </a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">
                  Beneficios
                </a>
              </li>
            </ul>
          </div>

          {/* Platform & Support Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Plataforma</h3>
            <ul className="space-y-2.5 text-sm text-[#D8F3DC]/85">
              <li>
                <a
                  href={apkAvailable ? APK_DOWNLOAD_PATH : '#descargar'}
                  download={apkAvailable ? 'de-mano-en-mano.apk' : undefined}
                  className="hover:text-white transition-colors"
                >
                  Descargar aplicación
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-white transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Comunidad y legal</h3>
            <ul className="space-y-2.5 text-sm text-[#D8F3DC]/85">
              {(['Instagram', 'Facebook', 'TikTok'] as const).map((network) => (
                <li key={network}>
                  <button
                    type="button"
                    onClick={() => setOpenSocial(network)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {network}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setOpenDoc('privacidad')}
                  className="hover:text-white transition-colors text-left"
                >
                  Política de privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOpenDoc('terminos')}
                  className="hover:text-white transition-colors text-left"
                >
                  Términos y condiciones
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Closing Phrase */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#D8F3DC]/80">
          <p>© 2026 De Mano en Mano. Todos los derechos reservados.</p>
          <p className="font-medium text-[#FAF8F5]">
            Apoyando a quienes producen, conectando a quienes consumen.
          </p>
        </div>
      </div>

      {openSocial && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenSocial(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#FAF8F5] text-[#343A40] p-6 sm:p-7 shadow-xl border border-[#1B4332]/15">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1B4332]/12">
              <h3 id="social-modal-title" className="text-xl font-bold text-[#1B4332]">
                Perfil de De Mano en Mano en {openSocial}
              </h3>
              <button
                type="button"
                onClick={() => setOpenSocial(null)}
                aria-label="Cerrar ventana"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#1B4332] hover:bg-[#D8F3DC]/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#343A40]/90">
              <p>
                <strong>Perfil oficial:</strong> pendiente de confirmar.
              </p>
              <p>
                <strong>Seguidores:</strong> dato pendiente de confirmar.
              </p>
              <p>
                Aún no se han compartido los enlaces ni las estadísticas oficiales de esta cuenta.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenSocial(null)}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessible Legal Modal */}
      {openDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenDoc(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div className="w-full max-w-lg max-h-[85dvh] overflow-y-auto rounded-2xl bg-[#FAF8F5] text-[#343A40] p-6 sm:p-7 shadow-xl border border-[#1B4332]/15">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1B4332]/12">
              <h3 id="legal-modal-title" className="text-xl font-bold text-[#1B4332]">
                {openDoc === 'privacidad' ? 'Política de privacidad' : 'Términos y condiciones'}
              </h3>
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                aria-label="Cerrar ventana"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#1B4332] hover:bg-[#D8F3DC]/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#343A40]/90">
              {openDoc === 'privacidad' ? (
                <>
                  <p>
                    En <strong>De Mano en Mano</strong> respetamos la privacidad de los productores,
                    comerciantes y compradores que interactúan con nuestra plataforma informativa y
                    próxima aplicación móvil.
                  </p>
                  <p>
                    Los datos ingresados en el formulario de contacto se utilizan exclusivamente para
                    responder consultas y brindar orientación sobre el proyecto. No comercializamos
                    ni cedemos información personal a terceros.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Este sitio web tiene carácter informativo y de presentación oficial de la
                    aplicación móvil <strong>De Mano en Mano</strong> en República Dominicana.
                  </p>
                  <p>
                    Las pantallas mostradas representan la experiencia prevista dentro de la
                    aplicación móvil. Los enlaces oficiales de descarga en tiendas digitales se
                    habilitarán una vez completado el lanzamiento público.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
