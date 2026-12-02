import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'que-es',
    question: '¿Qué es De Mano en Mano?',
    answer:
      'De Mano en Mano es una aplicación móvil diseñada para República Dominicana que conecta directamente a productores agrícolas y comerciantes locales con compradores finales, facilitando el acceso a productos frescos y precios justos sin intermediarios.',
  },
  {
    id: 'registro',
    question: '¿Cómo puedo registrarme?',
    answer:
      'Solo debes descargar la aplicación en tu teléfono cuando esté disponible, elegir si deseas ingresar como comprador o como productor, y completar tu registro con tus datos básicos en pocos minutos.',
  },
  {
    id: 'quienes',
    question: '¿Quiénes pueden utilizar la aplicación?',
    answer:
      'Pueden utilizarla tanto personas y familias que buscan comprar frutas, vegetales, granos y alimentos locales frescos, como agricultores, fincas, cooperativas y pequeños productores que desean vender directamente.',
  },
  {
    id: 'vender',
    question: '¿Cómo puedo vender mis productos?',
    answer:
      'Al crear tu cuenta como productor, accedes al Panel del productor dentro de la aplicación. Desde allí puedes publicar tus cosechas con fotografías, indicar el precio por libra o unidad, actualizar tu inventario y recibir pedidos.',
  },
  {
    id: 'cercanos',
    question: '¿Cómo puedo encontrar productores cercanos?',
    answer:
      'Dentro de la sección de búsqueda de la aplicación puedes explorar productos por categoría o provincia, ver la ubicación de origen de cada cosecha y descubrir productores cercanos a tu comunidad.',
  },
  {
    id: 'gratuita',
    question: '¿La aplicación es gratuita?',
    answer:
      'Sí, descargar y explorar De Mano en Mano es completamente gratuito para los usuarios. Nuestro objetivo es facilitar la conexión directa entre el campo dominicano y los hogares.',
  },
  {
    id: 'pedido',
    question: '¿Cómo puedo realizar un pedido?',
    answer:
      'Explora el catálogo, selecciona los productos que deseas agregar a tu carrito de compras, revisa las cantidades y confirma tu solicitud para coordinar directamente con el productor y dar seguimiento desde la aplicación.',
  },
  {
    id: 'verificado',
    question: '¿Cómo puedo convertirme en productor verificado?',
    answer:
      'Una vez registrado como productor en la aplicación, podrás completar la verificación de identidad y procedencia agrícola enviando tu información básica desde tu perfil para generar mayor confianza entre los compradores.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="preguntas" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
          <p className="text-sm font-semibold text-[#2D6A4F]">Preguntas frecuentes</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]">
            Resolvemos tus dudas sobre De Mano en Mano.
          </h2>
          <p className="mt-3 text-base text-[#343A40]/85">
            Conoce cómo funciona la plataforma tanto para comprar productos frescos como para vender
            tu producción local.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? 'bg-white border-[#1B4332]/25 shadow-xs'
                    : 'bg-white/80 border-[#1B4332]/10 hover:border-[#2D6A4F]/30'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-2xl"
                  >
                    <span className="text-base font-semibold text-[#1B4332]">
                      <span className="text-[#E07A5F] font-bold mr-2.5 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2D6A4F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-[#343A40]/90"
                  >
                    <div className="pt-2 border-t border-[#1B4332]/8">{item.answer}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
