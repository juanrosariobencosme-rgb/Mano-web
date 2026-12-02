import React from 'react';
import { ArrowDownRight, Download, MapPin, Search, ShoppingBag, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import { BotanicalContour, ManoAManoMark, SafeImage } from './BrandVisuals';
import { APK_DOWNLOAD_PATH, useApkAvailability } from '../useApkAvailability';

export function HeroSection() {
  const { apkAvailable } = useApkAvailability();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#FAF8F5] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle botanical background linework */}
      <BotanicalContour className="pointer-events-none absolute -top-6 right-0 w-[420px] opacity-[0.09] hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#2D6A4F]">
              Plataforma agrícola · República Dominicana
            </p>

            <h1 className="text-[clamp(1.95rem,5.2vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-[#1B4332]">
              Del productor a tu mesa, sin intermediarios.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#343A40]/90 max-w-xl">
              Conectamos a productores locales con personas que buscan productos frescos, de calidad
              y a precios justos. Compra directamente a quienes cultivan y producen.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href={apkAvailable ? APK_DOWNLOAD_PATH : '#descargar'}
                download={apkAvailable ? 'de-mano-en-mano.apk' : undefined}
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Descargar aplicación</span>
              </a>

              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 min-h-[48px] rounded-xl border border-[#1B4332]/25 bg-white/80 hover:bg-[#D8F3DC]/60 text-[#1B4332] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
              >
                <span>Conocer cómo funciona</span>
                <ArrowDownRight className="w-4 h-4 shrink-0 text-[#E07A5F]" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-[#1B4332]/12 max-w-xl">
              <p className="text-sm font-medium text-[#2D6A4F] flex items-center gap-2.5">
                <Sprout className="w-4 h-4 text-[#E07A5F] shrink-0" aria-hidden="true" />
                <span>Apoyamos el campo dominicano, conectando personas y oportunidades.</span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Visual Composition (Farmer + Produce + Mobile App Representation) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
              {/* Primary Farmer Photo + Secondary Fresh Harvest Photo */}
              <div className="col-span-12 sm:col-span-7 flex flex-col gap-3.5 sm:gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#1B4332]/10 bg-white shadow-sm aspect-[4/3]">
                  <SafeImage
                    src="/src/assets/images/hero_dominican_farmer_1795740853745.jpg"
                    alt="Productor agrícola dominicano sosteniendo una caja de madera con vegetales y frutas frescas recién cosechadas"
                    className="w-full h-full object-cover"
                    fallbackTitle="Productor agrícola dominicano"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="rounded-2xl overflow-hidden border border-[#1B4332]/10 bg-white shadow-sm aspect-[4/3]">
                    <SafeImage
                      src="/src/assets/images/fresh_produce_harvest_1795740854452.jpg"
                      alt="Frutas y vegetales frescos dominicanos: plátanos, tomates, aguacates, mangos, yuca y chinola"
                      className="w-full h-full object-cover"
                      fallbackTitle="Cosecha fresca local"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#D8F3DC]/65 border border-[#2D6A4F]/15 p-3 sm:p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[#1B4332]">
                      <MapPin className="w-4 h-4 text-[#E07A5F]" aria-hidden="true" />
                      <span className="text-[11px] font-semibold text-[#2D6A4F]">Origen directo</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1B4332] leading-snug">
                        Comercio local transparente
                      </p>
                      <p className="text-xs text-[#343A40]/85 mt-1 leading-relaxed">
                        Del campo a tu hogar con trato directo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Application Representation in Realistic Phone Frame */}
              <div className="col-span-12 sm:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[280px] sm:max-w-none rounded-[28px] bg-[#1B4332] p-2.5 shadow-lg border border-[#1B4332]/20">
                  <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden border border-white/10">
                    {/* Phone Top Bar */}
                    <div className="bg-[#1B4332] px-3.5 pt-3 pb-3.5 text-white">
                      <div className="w-12 h-1 rounded-full bg-white/25 mx-auto mb-3" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ManoAManoMark className="w-6 h-6" inverted />
                          <span className="text-xs font-bold tracking-tight">De Mano en Mano</span>
                        </div>
                        <ShoppingBag className="w-4 h-4 text-[#D8F3DC]" aria-hidden="true" />
                      </div>
                      <div className="mt-2.5 flex items-center gap-2 bg-white/12 rounded-lg px-2.5 py-1.5 text-[11px] text-[#D8F3DC]">
                        <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">Buscar plátanos, aguacate...</span>
                      </div>
                    </div>

                    {/* App Preview Body */}
                    <div className="p-3 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#1B4332]">Cosechas cercanas</span>
                        <span className="text-[#2D6A4F] font-medium">Hoy</span>
                      </div>

                      <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2.5 flex items-center gap-2.5">
                        <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-[#D8F3DC]">
                          <SafeImage
                            src="/src/assets/images/fresh_produce_harvest_1795740854452.jpg"
                            alt="Plátanos y vegetales frescos"
                            className="w-full h-full object-cover"
                            fallbackTitle="Cosecha"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#1B4332] truncate">
                            Plátano barahonero
                          </p>
                          <p className="text-[11px] text-[#343A40]/75 truncate">
                            Finca Los Robles · Directo
                          </p>
                          <p className="text-[11px] font-bold text-[#2D6A4F] mt-0.5 tabular-nums">
                            RD$ 22 / unidad
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2.5 flex items-center gap-2.5">
                        <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-[#D8F3DC]">
                          <SafeImage
                            src="/src/assets/images/farmer_field_portrait_1795740854830.jpg"
                            alt="Ajíes y cítricos frescos"
                            className="w-full h-full object-cover"
                            fallbackTitle="Huerta"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#1B4332] truncate">
                            Ajíes morrones dulces
                          </p>
                          <p className="text-[11px] text-[#343A40]/75 truncate">
                            Productora Ana · Constanza
                          </p>
                          <p className="text-[11px] font-bold text-[#2D6A4F] mt-0.5 tabular-nums">
                            RD$ 65 / libra
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#D8F3DC]/60 px-3 py-2 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#1B4332]">
                          Trato directo con productor
                        </span>
                        <span className="text-[11px] font-bold text-[#E07A5F]">Ver app</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
