import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  MessageCircle,
  Search,
  ShoppingBasket,
  Sprout,
  UserCheck,
} from 'lucide-react';

const STEPS = [
  {
    number: '01.',
    title: 'Descarga la aplicación',
    description: 'Instala De Mano en Mano en tu dispositivo móvil.',
    screenLabel: 'Instalación rápida',
  },
  {
    number: '02.',
    title: 'Crea tu cuenta',
    description: 'Regístrate como comprador o productor.',
    screenLabel: 'Perfil a tu medida',
  },
  {
    number: '03.',
    title: 'Explora o publica',
    description: 'Los compradores descubren productos y los productores publican sus ofertas.',
    screenLabel: 'Catálogo vivo',
  },
  {
    number: '04.',
    title: 'Conecta y realiza tu pedido',
    description: 'Contacta directamente con los productores y gestiona tus compras desde la aplicación.',
    screenLabel: 'Entrega y seguimiento',
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [accountRole, setAccountRole] = useState<'comprador' | 'productor'>('comprador');

  return (
    <section id="como-funciona" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2D6A4F]">¿Cómo funciona?</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
            Comprar y vender nunca fue tan sencillo.
          </h2>
          <p className="mt-3 text-base text-[#343A40]/85">
            Cuatro pasos claros para conectar la cosecha del campo con quienes buscan alimentos
            frescos cada día.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {STEPS.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <div
                key={step.number}
                className={`rounded-2xl border transition-colors duration-150 flex flex-col justify-between p-6 ${
                  isSelected
                    ? 'bg-white border-[#1B4332] shadow-sm'
                    : 'bg-white/80 border-[#1B4332]/10 hover:border-[#2D6A4F]/40'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-lg"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#2D6A4F]">
                      <span className="tabular-nums text-base font-bold text-[#E07A5F]">
                        {step.number}
                      </span>
                      <span>{step.screenLabel}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[#1B4332]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#343A40]/85">
                      {step.description}
                    </p>
                  </button>
                </div>

                {/* Mini Mobile Mockup Representation for Each Step */}
                <div className="mt-6 pt-5 border-t border-[#1B4332]/10">
                  <div className="rounded-xl bg-[#FAF8F5] border border-[#1B4332]/12 p-3.5 min-h-[146px] flex flex-col justify-between">
                    {index === 0 && (
                      <>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#1B4332] text-[#D8F3DC] flex items-center justify-center shrink-0">
                            <Download className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#1B4332]">De Mano en Mano</p>
                            <p className="text-[11px] text-[#343A40]/75">Android · iPhone</p>
                          </div>
                        </div>
                        <div className="mt-3 space-y-1.5">
                          <div className="h-2 w-full rounded-full bg-[#D8F3DC]" />
                          <div className="h-2 w-3/4 rounded-full bg-[#2D6A4F]/30" />
                        </div>
                        <p className="mt-3 text-[11px] font-semibold text-[#2D6A4F]">
                          Ligera y fácil de usar
                        </p>
                      </>
                    )}

                    {index === 1 && (
                      <>
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                          <span className="text-xs font-bold text-[#1B4332]">Elige tu perfil</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 my-2.5">
                          <button
                            type="button"
                            onClick={() => setAccountRole('comprador')}
                            className={`min-h-[40px] px-2 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              accountRole === 'comprador'
                                ? 'bg-[#1B4332] text-white'
                                : 'bg-white text-[#343A40] border border-[#1B4332]/15'
                            }`}
                          >
                            Comprador
                          </button>
                          <button
                            type="button"
                            onClick={() => setAccountRole('productor')}
                            className={`min-h-[40px] px-2 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              accountRole === 'productor'
                                ? 'bg-[#1B4332] text-white'
                                : 'bg-white text-[#343A40] border border-[#1B4332]/15'
                            }`}
                          >
                            Productor
                          </button>
                        </div>
                        <p className="text-[11px] text-[#343A40]/80">
                          {accountRole === 'comprador'
                            ? 'Compra productos frescos cerca de ti.'
                            : 'Publica tus cosechas sin intermediarios.'}
                        </p>
                      </>
                    )}

                    {index === 2 && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1B4332]">Cosechas hoy</span>
                          <Search className="w-3.5 h-3.5 text-[#2D6A4F]" aria-hidden="true" />
                        </div>
                        <div className="space-y-2 my-2">
                          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 border border-[#1B4332]/10">
                            <span className="text-[11px] font-medium text-[#1B4332] flex items-center gap-1.5">
                              <ShoppingBasket className="w-3.5 h-3.5 text-[#E07A5F]" aria-hidden="true" />
                              Aguacate criollo
                            </span>
                            <span className="text-[11px] font-bold text-[#2D6A4F] tabular-nums">
                              RD$ 45
                            </span>
                          </div>
                          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 border border-[#1B4332]/10">
                            <span className="text-[11px] font-medium text-[#1B4332] flex items-center gap-1.5">
                              <Sprout className="w-3.5 h-3.5 text-[#2D6A4F]" aria-hidden="true" />
                              Publicar lote
                            </span>
                            <span className="text-[11px] font-semibold text-[#E07A5F]">Nuevo</span>
                          </div>
                        </div>
                      </>
                    )}

                    {index === 3 && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1B4332]">Pedido directo</span>
                          <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                        </div>
                        <div className="my-2 rounded-lg bg-[#D8F3DC]/60 px-2.5 py-2 text-[11px] text-[#1B4332] flex items-center gap-2">
                          <MessageCircle className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0" aria-hidden="true" />
                          <span>Coordinando entrega con el productor</span>
                        </div>
                        <p className="text-[11px] font-semibold text-[#2D6A4F]">
                          Seguimiento claro en la app
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
