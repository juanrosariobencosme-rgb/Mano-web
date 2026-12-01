import React from 'react';
import {
  Boxes,
  ClipboardList,
  Handshake,
  Leaf,
  PackageCheck,
  ShoppingBag,
  Sprout,
  Tag,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';

const BUYER_BENEFITS = [
  {
    icon: Leaf,
    title: 'Acceso a productos frescos',
    detail: 'Frutas, vegetales y alimentos recién cosechados sin largas esperas en almacén.',
  },
  {
    icon: Handshake,
    title: 'Conexión directa con productores',
    detail: 'Trato cercano con quienes cultivan la tierra y producen en distintas regiones del país.',
  },
  {
    icon: ShoppingBag,
    title: 'Variedad de productos locales',
    detail: 'Opciones de temporada provenientes de fincas, huertos y comercios dominicanos.',
  },
  {
    icon: Tag,
    title: 'Consulta de precios y disponibilidad',
    detail: 'Información transparente por libra, unidad o saco antes de realizar tu pedido.',
  },
  {
    icon: PackageCheck,
    title: 'Seguimiento de pedidos',
    detail: 'Mantente al tanto de cada etapa desde que el productor confirma hasta la entrega.',
  },
];

const PRODUCER_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Mayor visibilidad comercial',
    detail: 'Muestra tus cosechas y productos locales a más personas sin depender de terceros.',
  },
  {
    icon: Upload,
    title: 'Publicación sencilla de productos',
    detail: 'Sube fotos, precios y cantidades disponibles desde tu teléfono en pocos pasos.',
  },
  {
    icon: Boxes,
    title: 'Administración de inventario',
    detail: 'Actualiza existencias en tiempo real según lo que hayas cosechado o vendido.',
  },
  {
    icon: ClipboardList,
    title: 'Gestión de pedidos',
    detail: 'Organiza solicitudes recibidas, confirma horarios y mantén el control de tus ventas.',
  },
  {
    icon: Users,
    title: 'Acceso a nuevos compradores',
    detail: 'Conecta con familias, colmados y negocios que valoran la producción nacional.',
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-white py-20 sm:py-24 border-y border-[#1B4332]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Fair Trade Emphasis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#2D6A4F]">Beneficios</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
              Una plataforma que beneficia a todos.
            </h2>
          </div>
          <div className="lg:col-span-5 rounded-2xl bg-[#D8F3DC]/50 border border-[#2D6A4F]/20 p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1B4332]">
                Comercio justo y economía local
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#343A40]/90">
                Al eliminar intermediarios innecesarios, el productor recibe un pago más justo y el
                comprador disfruta alimentos frescos a precios equilibrados.
              </p>
            </div>
          </div>
        </div>

        {/* Two Benefit Columns */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Compradores */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 p-6 sm:p-8">
            <div className="pb-5 border-b border-[#1B4332]/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#2D6A4F]">Para hogares y negocios</p>
                <h3 className="mt-1 text-2xl font-bold text-[#1B4332]">
                  Beneficios para compradores
                </h3>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {BUYER_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#1B4332]/12 text-[#2D6A4F] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#1B4332]">{item.title}</h4>
                      <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Productores */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 p-6 sm:p-8">
            <div className="pb-5 border-b border-[#1B4332]/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#E07A5F]">Para el campo dominicano</p>
                <h3 className="mt-1 text-2xl font-bold text-[#1B4332]">
                  Beneficios para productores
                </h3>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[#E07A5F]/15 text-[#E07A5F] flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {PRODUCER_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#1B4332]/12 text-[#E07A5F] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#1B4332]">{item.title}</h4>
                      <p className="mt-1 text-sm text-[#343A40]/85 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
