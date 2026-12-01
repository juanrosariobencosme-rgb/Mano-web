import React, { useState } from 'react';
import { BellRing, QrCode, Smartphone } from 'lucide-react';
import { AppStoreIcon, GooglePlayIcon, QrCodePlaceholder } from './BrandVisuals';

export function DownloadSection() {
  const [selectedStore, setSelectedStore] = useState<'android' | 'iphone' | null>(null);

  return (
    <section id="descargar" className="bg-[#1B4332] text-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold text-[#D8F3DC] tracking-wide">
              Aplicación móvil Mano a Mano
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
              El campo dominicano está más cerca de ti.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#D8F3DC]/90 max-w-2xl">
              Descarga Mano a Mano y comienza a descubrir una nueva forma de comprar y vender
              productos locales.
            </p>

            {/* Store Buttons: Honest "Próximamente" State */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setSelectedStore('android')}
                className="flex items-center gap-3.5 px-5 py-3.5 min-h-[56px] rounded-xl bg-white text-[#1B4332] hover:bg-[#FAF8F5] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F3DC]"
              >
                <GooglePlayIcon className="w-7 h-7 shrink-0" />
                <div>
                  <span className="block text-[11px] font-semibold text-[#2D6A4F]">
                    Próximamente en Google Play
                  </span>
                  <span className="block text-sm font-bold text-[#1B4332]">
                    Descargar para Android
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedStore('iphone')}
                className="flex items-center gap-3.5 px-5 py-3.5 min-h-[56px] rounded-xl bg-[#2D6A4F] text-white border border-white/20 hover:bg-[#2D6A4F]/85 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F3DC]"
              >
                <AppStoreIcon className="w-7 h-7 shrink-0 text-white" />
                <div>
                  <span className="block text-[11px] font-semibold text-[#D8F3DC]">
                    Próximamente en App Store
                  </span>
                  <span className="block text-sm font-bold text-white">
                    Descargar para iPhone
                  </span>
                </div>
              </button>
            </div>

            {/* Honest feedback message when a store button is clicked */}
            {selectedStore && (
              <div
                role="status"
                className="rounded-xl bg-[#2D6A4F]/70 border border-[#D8F3DC]/30 p-4 flex items-start gap-3 max-w-xl"
              >
                <BellRing className="w-5 h-5 text-[#E07A5F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-[#FAF8F5] leading-relaxed">
                  <p className="font-semibold">
                    {selectedStore === 'android'
                      ? 'Versión para Android en preparación (Próximamente).'
                      : 'Versión para iPhone en preparación (Próximamente).'}
                  </p>
                  <p className="mt-1 text-[#D8F3DC]">
                    Todavía no hemos publicado los enlaces oficiales en las tiendas. Si deseas
                    recibir aviso cuando esté disponible, escríbenos en la{' '}
                    <a
                      href="#contacto"
                      className="underline font-semibold text-white hover:text-[#D8F3DC]"
                    >
                      sección de contacto
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right QR Code Space */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="w-full max-w-sm rounded-2xl bg-[#FAF8F5] text-[#1B4332] p-6 sm:p-7 shadow-lg border border-white/15 flex flex-col items-center text-center">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2D6A4F]">
                <QrCode className="w-4 h-4 text-[#E07A5F]" aria-hidden="true" />
                <span>Código QR de descarga</span>
              </div>

              <div className="mt-4 p-3 rounded-2xl bg-white border border-[#1B4332]/12">
                <QrCodePlaceholder className="w-36 h-36 sm:w-40 sm:h-40" />
              </div>

              <p className="mt-4 text-base font-bold text-[#1B4332]">Próximamente disponible</p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#343A40]/85 leading-relaxed">
                Cuando la aplicación esté publicada, podrás escanear este código QR desde la cámara
                de tu teléfono para descargarla directamente.
              </p>

              <div className="mt-4 pt-4 border-t border-[#1B4332]/10 w-full flex items-center justify-center gap-2 text-xs font-medium text-[#2D6A4F]">
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Compatible con Android y iPhone</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
