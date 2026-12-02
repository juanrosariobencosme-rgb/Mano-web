import React, { useEffect, useState } from 'react';
import { BellRing, Globe2, QrCode, Smartphone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { AppStoreIcon, GooglePlayIcon } from './BrandVisuals';

const APK_PATH = '/downloads/de-mano-en-mano.apk';

export function DownloadSection() {
  const [selectedStore, setSelectedStore] = useState<'iphone' | null>(null);
  const [apkAvailable, setApkAvailable] = useState(false);
  const [apkCheckFailed, setApkCheckFailed] = useState(false);

  useEffect(() => {
    let isActive = true;

    fetch(APK_PATH, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
        if (isActive) {
          setApkAvailable(response.ok && !contentType.includes('text/html'));
        }
      })
      .catch((error: unknown) => {
        console.error('No se pudo comprobar si el APK está disponible:', error);
        if (isActive) {
          setApkCheckFailed(true);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const qrTarget =
    typeof window === 'undefined' ? APK_PATH : new URL(APK_PATH, window.location.origin).href;

  return (
    <section id="descargar" className="bg-[#1B4332] text-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold text-[#D8F3DC] tracking-wide">
              Aplicación móvil De Mano en Mano
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
              El campo dominicano está más cerca de ti.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#D8F3DC]/90 max-w-2xl">
              Descarga De Mano en Mano y comienza a descubrir una nueva forma de comprar y vender
              productos locales.
            </p>

            {/* Store Buttons: Honest "Próximamente" State */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {apkAvailable ? (
                <a
                  href={APK_PATH}
                  download="de-mano-en-mano.apk"
                  className="flex items-center gap-3.5 px-5 py-3.5 min-h-[56px] rounded-xl bg-white text-[#1B4332] hover:bg-[#FAF8F5] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F3DC]"
                >
                  <GooglePlayIcon className="w-7 h-7 shrink-0" />
                  <div>
                    <span className="block text-[11px] font-semibold text-[#2D6A4F]">
                      APK disponible
                    </span>
                    <span className="block text-sm font-bold text-[#1B4332]">
                      Descargar para Android
                    </span>
                  </div>
                </a>
              ) : (
                <div
                  aria-disabled="true"
                  className="flex items-center gap-3.5 px-5 py-3.5 min-h-[56px] rounded-xl bg-white/80 text-[#1B4332]/65 border border-[#1B4332]/10 text-left"
                >
                  <GooglePlayIcon className="w-7 h-7 shrink-0" />
                  <div>
                    <span className="block text-[11px] font-semibold text-[#2D6A4F]">
                      APK pendiente
                    </span>
                    <span className="block text-sm font-bold text-[#1B4332]">
                      Descargar para Android
                    </span>
                  </div>
                </div>
              )}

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

              <button
                type="button"
                disabled
                aria-describedby="web-platform-status"
                className="sm:col-span-2 flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#2D6A4F]/60 text-white/80 border border-white/15 cursor-not-allowed text-sm font-semibold"
              >
                <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Usar plataforma web</span>
              </button>
            </div>
            <p id="web-platform-status" className="text-xs text-[#D8F3DC]/80">
              El enlace de la plataforma web se activará cuando esté disponible.
            </p>

            {/* Honest feedback message when a store button is clicked */}
            {selectedStore === 'iphone' && (
              <div
                role="status"
                className="rounded-xl bg-[#2D6A4F]/70 border border-[#D8F3DC]/30 p-4 flex items-start gap-3 max-w-xl"
              >
                <BellRing className="w-5 h-5 text-[#E07A5F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-[#FAF8F5] leading-relaxed">
                  <p className="font-semibold">
                    Versión para iPhone en preparación (Próximamente).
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
            {apkCheckFailed && (
              <p role="status" className="text-sm text-[#D8F3DC]">
                No se pudo comprobar si el APK está disponible. Inténtalo de nuevo más tarde.
              </p>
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
                {apkAvailable ? (
                  <a
                    href={APK_PATH}
                    download="de-mano-en-mano.apk"
                    aria-label="Escanear o abrir el enlace para descargar el APK de Android"
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                  >
                    <QRCodeSVG
                      value={qrTarget}
                      size={160}
                      level="H"
                      bgColor="#FFFFFF"
                      fgColor="#1B4332"
                    />
                  </a>
                ) : (
                  <div className="w-36 h-36 sm:w-40 sm:h-40 flex flex-col items-center justify-center gap-2 rounded-xl bg-[#D8F3DC]/45 text-[#1B4332]">
                    <QrCode className="w-10 h-10 text-[#2D6A4F]" aria-hidden="true" />
                    <span className="max-w-[9rem] text-xs font-semibold leading-relaxed">
                      QR pendiente del APK
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-4 text-base font-bold text-[#1B4332]">
                {apkAvailable ? 'Escanea para descargar' : 'APK aún no disponible'}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#343A40]/85 leading-relaxed">
                {apkAvailable
                  ? 'Escanea el código con la cámara de tu teléfono para descargar el APK de Android.'
                  : 'El código QR y la descarga se activarán cuando el APK esté en public\\downloads\\de-mano-en-mano.apk.'}
              </p>

              <div className="mt-4 pt-4 border-t border-[#1B4332]/10 w-full flex items-center justify-center gap-2 text-xs font-medium text-[#2D6A4F]">
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>APK para Android · iPhone próximamente</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
