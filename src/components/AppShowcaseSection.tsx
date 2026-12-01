import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  MapPin,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sprout,
  Truck,
} from 'lucide-react';
import { SafeImage } from './BrandVisuals';

export function AppShowcaseSection() {
  const [searchCat, setSearchCat] = useState<'Frutas' | 'Vegetales' | 'Granos'>('Frutas');
  const [cartQty, setCartQty] = useState(2);
  const [stockActive, setStockActive] = useState(true);

  const searchItems: Record<'Frutas' | 'Vegetales' | 'Granos', Array<{ name: string; origin: string; price: string }>> = {
    Frutas: [
      { name: 'Mango banilejo', origin: 'Baní', price: 'RD$ 35 / lb' },
      { name: 'Chinola fresca', origin: 'Monte Plata', price: 'RD$ 55 / lb' },
    ],
    Vegetales: [
      { name: 'Tomate ensalada', origin: 'Constanza', price: 'RD$ 48 / lb' },
      { name: 'Ají cubanela', origin: 'La Vega', price: 'RD$ 42 / lb' },
    ],
    Granos: [
      { name: 'Habichuela roja', origin: 'San Juan', price: 'RD$ 75 / lb' },
      { name: 'Guandules verdes', origin: 'Azua', price: 'RD$ 90 / lb' },
    ],
  };

  return (
    <section id="descubre-app" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2D6A4F]">Descubre la aplicación</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
            Todo lo que necesitas, en una sola aplicación.
          </h2>
          <p className="mt-3 text-base text-[#343A40]/85">
            Diseñada con una interfaz clara y cercana para que tanto compradores como productores
            naveguen con facilidad desde cualquier teléfono.
          </p>
        </div>

        {/* 6 Mobile Screens Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Screen 1: Inicio y catálogo */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col">
                <div className="bg-[#1B4332] text-white px-4 pt-3 pb-3.5">
                  <div className="w-10 h-1 rounded-full bg-white/25 mx-auto mb-2.5" />
                  <p className="text-[11px] text-[#D8F3DC]">Buenos días</p>
                  <p className="text-sm font-bold">Inicio y catálogo</p>
                </div>
                <div className="p-3.5 space-y-3 flex-1 overflow-hidden">
                  <div className="rounded-xl bg-[#D8F3DC]/65 p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#1B4332]">Cosecha de temporada</p>
                      <p className="text-[11px] text-[#2D6A4F]">Productos directos del campo</p>
                    </div>
                    <Sprout className="w-5 h-5 text-[#1B4332] shrink-0" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2">
                      <div className="aspect-[4/3] rounded-lg overflow-hidden mb-1.5">
                        <SafeImage
                          src="/src/assets/images/fresh_produce_harvest_1795740854452.jpg"
                          alt="Plátanos y yuca fresca"
                          className="w-full h-full object-cover"
                          fallbackTitle="Catálogo"
                        />
                      </div>
                      <p className="text-xs font-bold text-[#1B4332] truncate">Yuca mocana</p>
                      <p className="text-[11px] font-semibold text-[#2D6A4F] tabular-nums">
                        RD$ 30 / lb
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2">
                      <div className="aspect-[4/3] rounded-lg overflow-hidden mb-1.5">
                        <SafeImage
                          src="/src/assets/images/local_market_table_1795740856005.jpg"
                          alt="Lechosa y aguacate criollo"
                          className="w-full h-full object-cover"
                          fallbackTitle="Frutas"
                        />
                      </div>
                      <p className="text-xs font-bold text-[#1B4332] truncate">Lechosa madura</p>
                      <p className="text-[11px] font-semibold text-[#2D6A4F] tabular-nums">
                        RD$ 60 / ud
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Inicio y catálogo</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Explora productos frescos del día organizados por categorías, temporada y cercanía.
            </p>
          </article>

          {/* Screen 2: Búsqueda de productos */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col">
                <div className="bg-white border-b border-[#1B4332]/10 px-4 pt-3 pb-3">
                  <div className="w-10 h-1 rounded-full bg-[#1B4332]/15 mx-auto mb-2.5" />
                  <p className="text-sm font-bold text-[#1B4332]">Búsqueda de productos</p>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#FAF8F5] border border-[#1B4332]/15 px-2.5 py-1.5 text-xs text-[#343A40]/75">
                    <span className="flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-[#2D6A4F]" aria-hidden="true" />
                      Buscar por nombre o provincia
                    </span>
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-3.5 space-y-3 flex-1">
                  <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-lg border border-[#1B4332]/10">
                    {(['Frutas', 'Vegetales', 'Granos'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSearchCat(cat)}
                        className={`py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                          searchCat === cat
                            ? 'bg-[#1B4332] text-white'
                            : 'text-[#343A40] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {searchItems[searchCat].map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl bg-white border border-[#1B4332]/10 p-3 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#1B4332]">{item.name}</p>
                          <p className="text-[11px] text-[#343A40]/75 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-[#E07A5F]" aria-hidden="true" />
                            {item.origin}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#2D6A4F] tabular-nums">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Búsqueda de productos</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Filtra rápidamente por frutas, vegetales, granos o provincia de origen.
            </p>
          </article>

          {/* Screen 3: Detalle de productos */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col">
                <div className="relative h-32">
                  <SafeImage
                    src="/src/assets/images/farmer_field_portrait_1795740854830.jpg"
                    alt="Cosecha fresca de ajíes y naranjas"
                    className="w-full h-full object-cover"
                    fallbackTitle="Detalle del producto"
                  />
                </div>
                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-[#2D6A4F]">
                          Cultivo local · Constanza
                        </p>
                        <h4 className="text-sm font-bold text-[#1B4332]">
                          Ajíes morrones seleccionados
                        </h4>
                      </div>
                      <p className="text-sm font-extrabold text-[#1B4332] tabular-nums shrink-0">
                        RD$ 65
                      </p>
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#343A40]/80 leading-relaxed">
                      Cosechados al amanecer. Disponibles por libra o caja de finca.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF8F5] border border-[#1B4332]/10 p-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-[#1B4332]">Finca Valle Verde</p>
                      <p className="text-[10px] text-[#2D6A4F]">Productor verificado</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                  </div>

                  <div className="rounded-xl bg-[#1B4332] text-white text-center py-2 text-xs font-semibold">
                    Agregar al carrito
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Detalle de productos</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Consulta descripción, unidad de venta, disponibilidad real y perfil del productor.
            </p>
          </article>

          {/* Screen 4: Carrito de compras */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col justify-between">
                <div>
                  <div className="bg-white border-b border-[#1B4332]/10 px-4 pt-3 pb-3 flex items-center justify-between">
                    <div>
                      <div className="w-10 h-1 rounded-full bg-[#1B4332]/15 mb-2" />
                      <p className="text-sm font-bold text-[#1B4332]">Carrito de compras</p>
                    </div>
                    <ShoppingCart className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                  </div>

                  <div className="p-3.5 space-y-2.5">
                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#1B4332]">Aguacate criollo (lb)</p>
                        <p className="text-[11px] text-[#2D6A4F] tabular-nums">RD$ 45 c/u</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                          aria-label="Reducir cantidad"
                          className="w-8 h-8 rounded-md bg-[#FAF8F5] border border-[#1B4332]/15 flex items-center justify-center text-[#1B4332]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#1B4332] w-4 text-center tabular-nums">
                          {cartQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCartQty((q) => Math.min(9, q + 1))}
                          aria-label="Aumentar cantidad"
                          className="w-8 h-8 rounded-md bg-[#1B4332] text-white flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-3 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#1B4332]">Plátanos verdes (5 ud)</p>
                        <p className="text-[11px] text-[#2D6A4F] tabular-nums">RD$ 110</p>
                      </div>
                      <span className="text-xs font-bold text-[#1B4332] tabular-nums">x 1</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-t border-[#1B4332]/10 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#343A40]/80">Total estimado</span>
                    <span className="font-extrabold text-[#1B4332] tabular-nums">
                      RD$ {cartQty * 45 + 110}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#E07A5F] text-[#1B4332] text-center py-2 text-xs font-bold">
                    Confirmar pedido
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Carrito de compras</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Revisa tus cantidades, calcula el total al instante y confirma tu compra en segundos.
            </p>
          </article>

          {/* Screen 5: Seguimiento de pedidos */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col">
                <div className="bg-white border-b border-[#1B4332]/10 px-4 pt-3 pb-3">
                  <div className="w-10 h-1 rounded-full bg-[#1B4332]/15 mx-auto mb-2" />
                  <p className="text-sm font-bold text-[#1B4332]">Seguimiento de pedidos</p>
                </div>

                <div className="p-3.5 space-y-3 flex-1">
                  <div className="rounded-xl bg-[#D8F3DC]/65 p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#1B4332]">Pedido #1048</p>
                      <p className="text-[11px] text-[#2D6A4F]">En preparación en finca</p>
                    </div>
                    <Truck className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                  </div>

                  <div className="rounded-xl bg-white border border-[#1B4332]/10 p-3 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#1B4332] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[#1B4332]">
                        Pedido recibido por productor
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center shrink-0">
                        <Package className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[#1B4332]">
                        Empacando cosecha fresca
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 opacity-60">
                      <span className="w-5 h-5 rounded-full border border-[#1B4332]/30 flex items-center justify-center shrink-0 text-[10px] font-bold text-[#1B4332]">
                        3
                      </span>
                      <span className="text-xs font-medium text-[#343A40]">
                        En camino a tu hogar
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Seguimiento de pedidos</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Visualiza en tiempo real si tu pedido fue aceptado, empacado o enviado.
            </p>
          </article>

          {/* Screen 6: Panel del productor */}
          <article className="flex flex-col">
            <div className="rounded-[28px] bg-[#1B4332] p-2.5 shadow-md">
              <div className="rounded-[22px] bg-[#FAF8F5] overflow-hidden min-h-[340px] flex flex-col">
                <div className="bg-[#1B4332] text-white px-4 pt-3 pb-3.5">
                  <div className="w-10 h-1 rounded-full bg-white/25 mx-auto mb-2.5" />
                  <p className="text-[11px] text-[#D8F3DC]">Modo productor</p>
                  <p className="text-sm font-bold">Panel del productor</p>
                </div>

                <div className="p-3.5 space-y-2.5 flex-1">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2.5">
                      <p className="text-[10px] text-[#343A40]/75">Pedidos hoy</p>
                      <p className="text-lg font-extrabold text-[#1B4332] tabular-nums">6</p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#1B4332]/10 p-2.5">
                      <p className="text-[10px] text-[#343A40]/75">Productos activos</p>
                      <p className="text-lg font-extrabold text-[#2D6A4F] tabular-nums">12</p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-[#1B4332]/10 p-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#1B4332]">Tomates de finca</p>
                      <p className="text-[11px] text-[#343A40]/75">
                        {stockActive ? 'Disponible en catálogo' : 'Pausado temporalmente'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStockActive((s) => !s)}
                      aria-pressed={stockActive}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        stockActive
                          ? 'bg-[#D8F3DC] text-[#1B4332]'
                          : 'bg-[#FAF8F5] text-[#343A40] border border-[#1B4332]/15'
                      }`}
                    >
                      {stockActive ? 'Activo' : 'Pausado'}
                    </button>
                  </div>

                  <div className="rounded-xl bg-[#E07A5F] text-[#1B4332] text-center py-2 text-xs font-bold">
                    + Publicar nuevo producto
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1B4332]">Panel del productor</h3>
            <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
              Publica nuevas cosechas, controla tu inventario y administra pedidos recibidos.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
