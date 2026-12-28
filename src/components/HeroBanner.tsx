import React, { useState, useEffect } from 'react'
import { ShieldCheck, ChevronRight, ChevronLeft, Leaf, Truck, Wallet, MessageCircle } from 'lucide-react'

const BANNERS = [
  {
    tag: 'Fresco del día',
    title: 'Cortes selectos, abarrotes y vegetales de mercado',
    subtitle: 'Res, cerdo, pollo, frutas, verduras y básicos de despensa listos para llegar frescos a tu mesa en Granada.',
    accent: 'bg-gradient-to-r from-[#1F4D3A] via-[#275C45] to-[#173B2C]',
    badge: 'Calidad y frescura garantizada',
  },
  {
    tag: 'De la huerta y la carnicería',
    title: 'Pollo fresco, embutidos artesanales y hierbas',
    subtitle: 'Chorizos criollos, pechuga, quesos, tomate, cebolla y todo lo que necesitas para cocinar hoy.',
    accent: 'bg-gradient-to-r from-[#2D5A43] via-[#3A6B50] to-[#1F4D3A]',
    badge: 'Precios de barrio todos los días',
  },
  {
    tag: 'Pedidos sin filas',
    title: 'Arma tu mercado en línea y recíbelo en tu puerta',
    subtitle: 'Elige tus productos, indica cómo prefieres tus cortes y paga contra entrega o por transferencia.',
    accent: 'bg-gradient-to-r from-[#1B4332] via-[#2B5D47] to-[#4E7A5B]',
    badge: 'Envíos rápidos en toda Granada',
  },
]

export const HeroBanner: React.FC = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BANNERS.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrent((prev) => (prev + 1) % BANNERS.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)

  const banner = BANNERS[current]

  return (
    <div className="max-w-7xl mx-auto px-4 pt-4 pb-2">
      {/* Banner Carousel Card */}
      <div className={`relative overflow-hidden rounded-2xl ${banner.accent} text-[#F6F8F5] shadow-sm transition-colors duration-300`}>
        <div className="relative z-10 px-6 sm:px-10 py-7 sm:py-10 max-w-2xl">
          <div className="flex items-center gap-2 text-[#D8E7D6] text-xs font-semibold tracking-wide mb-2">
            <Leaf className="w-3.5 h-3.5" />
            <span>{banner.tag}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight mb-3 text-balance text-white">
            {banner.title}
          </h2>

          <p className="text-[#E6EEE5] text-sm sm:text-base mb-5 font-normal leading-relaxed max-w-xl">
            {banner.subtitle}
          </p>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#ECF1EA]">
            <ShieldCheck className="w-4 h-4 text-[#B9D8B8]" />
            <span>{banner.badge}</span>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Anterior"
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5 px-1.5">
            {BANNERS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  current === idx ? 'w-5 bg-[#ECF1EA]' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Siguiente"
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Soft organic ambient accent */}
        <div className="absolute -right-14 -top-14 w-64 h-64 rounded-full bg-[#4E7A5B]/30 blur-3xl pointer-events-none" />
      </div>

      {/* Market Value Props Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
        <div className="bg-[#ECF1EA] p-3 rounded-xl border border-[#D5DED2] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white text-[#1F4D3A] flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-[#161B18] leading-tight truncate">Mercado fresco</h4>
            <p className="text-[11px] text-[#526058] truncate">Carnes, verduras y abarrotes</p>
          </div>
        </div>

        <div className="bg-[#ECF1EA] p-3 rounded-xl border border-[#D5DED2] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white text-[#1F4D3A] flex items-center justify-center shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-[#161B18] leading-tight truncate">Delivery rápido</h4>
            <p className="text-[11px] text-[#526058] truncate">En toda Granada</p>
          </div>
        </div>

        <div className="bg-[#ECF1EA] p-3 rounded-xl border border-[#D5DED2] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white text-[#1F4D3A] flex items-center justify-center shrink-0">
            <Wallet className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-[#161B18] leading-tight truncate">Pago cómodo</h4>
            <p className="text-[11px] text-[#526058] truncate">Efectivo C$/USD o transferencia</p>
          </div>
        </div>

        <div className="bg-[#ECF1EA] p-3 rounded-xl border border-[#D5DED2] flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white text-[#1F4D3A] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-[#161B18] leading-tight truncate">Pedidos WhatsApp</h4>
            <p className="text-[11px] text-[#526058] truncate">Atención personalizada</p>
          </div>
        </div>
      </div>
    </div>
  )
}
