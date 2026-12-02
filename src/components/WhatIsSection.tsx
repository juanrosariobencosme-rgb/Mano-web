import React from 'react';
import { ShoppingBasket, Sprout, Store } from 'lucide-react';
import { SafeImage } from './BrandVisuals';

export function WhatIsSection() {
  return (
    <section id="que-es" className="bg-white py-20 sm:py-24 border-y border-[#1B4332]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#2D6A4F]">¿Qué es De Mano en Mano?</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
            Conectamos el campo con tu hogar.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#343A40]/90">
            De Mano en Mano es una plataforma digital creada para facilitar la comercialización de
            productos agrícolas y locales, permitiendo que los productores vendan directamente a los
            consumidores sin depender de intermediarios.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid for the 3 Core Pillars */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Para compradores */}
          <article className="lg:col-span-5 rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 overflow-hidden flex flex-col justify-between">
            <div className="p-6 sm:p-7">
              <div className="w-11 h-11 rounded-xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center mb-5">
                <ShoppingBasket className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#2D6A4F]">01 · Hogares y negocios</p>
              <h3 className="mt-1.5 text-xl font-bold text-[#1B4332]">Para compradores</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#343A40]/90">
                Encuentra frutas, vegetales, granos y productos locales directamente de sus
                productores.
              </p>
            </div>
            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <div className="rounded-xl overflow-hidden aspect-[4/3] border border-[#1B4332]/10">
                <SafeImage
                  src="/src/assets/images/local_market_table_1795740856005.jpg"
                  alt="Canasta con aguacates, plátanos, lechosa y hierbas frescas en un hogar dominicano"
                  className="w-full h-full object-cover"
                  fallbackTitle="Productos frescos en tu mesa"
                />
              </div>
            </div>
          </article>

          {/* Card 2: Para productores */}
          <article className="lg:col-span-4 rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 overflow-hidden flex flex-col justify-between">
            <div className="p-6 sm:p-7">
              <div className="w-11 h-11 rounded-xl bg-[#E07A5F]/15 text-[#1B4332] flex items-center justify-center mb-5">
                <Sprout className="w-5 h-5 text-[#E07A5F]" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#2D6A4F]">02 · Agricultores y fincas</p>
              <h3 className="mt-1.5 text-xl font-bold text-[#1B4332]">Para productores</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#343A40]/90">
                Publica tus productos, administra tu inventario y llega a nuevos clientes.
              </p>
            </div>
            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <div className="rounded-xl overflow-hidden aspect-[4/3] border border-[#1B4332]/10">
                <SafeImage
                  src="/src/assets/images/farmer_field_portrait_1795740854830.jpg"
                  alt="Productora agrícola dominicana revisando cosecha fresca de ajíes y naranjas"
                  className="w-full h-full object-cover"
                  fallbackTitle="Productores locales"
                />
              </div>
            </div>
          </article>

          {/* Card 3: Para el comercio local */}
          <article className="lg:col-span-3 rounded-2xl bg-[#D8F3DC]/45 border border-[#2D6A4F]/20 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#1B4332] text-white flex items-center justify-center mb-5">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#2D6A4F]">03 · Economía cercana</p>
              <h3 className="mt-1.5 text-xl font-bold text-[#1B4332]">Para el comercio local</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#343A40]/95">
                Impulsamos una forma más directa, transparente y accesible de comercializar
                productos.
              </p>
              <div className="mt-5 rounded-xl overflow-hidden aspect-[4/3] border border-[#1B4332]/10">
                <SafeImage
                  src="/src/assets/images/fresh_produce_harvest_1795740854452.jpg"
                  alt="Variedad de frutas, vegetales y víveres frescos para el comercio local"
                  className="w-full h-full object-cover"
                  fallbackTitle="Cosecha para el comercio local"
                />
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-[#1B4332]/15 space-y-2.5">
              <p className="text-xs font-semibold text-[#1B4332]">
                Principios del intercambio directo
              </p>
              <ul className="space-y-2 text-xs text-[#343A40]/90">
                <li>· Precios claros sin cadenas largas</li>
                <li>· Valor justo para quien cosecha</li>
                <li>· Productos locales de temporada</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
