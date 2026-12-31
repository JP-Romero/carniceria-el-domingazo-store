import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { Product, ProductVariantOption } from '../types'

interface ProductCardProps {
  product: Product
  currency: 'NIO' | 'USD'
  exchangeRate: number
  cartQuantity: number
  onAddToCart: (product: Product, selectedVariant?: ProductVariantOption | null) => void
  onUpdateQuantity: (productId: string, quantity: number, variantName?: string | null) => void
  onOpenDetail?: (product: Product) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  exchangeRate,
  cartQuantity,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) => {
  const hasVariants = product.variants && product.variants.length > 0 && product.variants[0].options?.length > 0
  const firstVariantGroup = hasVariants ? product.variants![0] : null

  const normalizedOptions: ProductVariantOption[] = (firstVariantGroup?.options || []).map((opt) => {
    if (typeof opt === 'string') {
      return { name: opt, price_nio: product.price_nio, price_usd: product.price_usd || undefined }
    }
    return opt
  })

  const [selectedVariant, setSelectedVariant] = useState<ProductVariantOption | null>(
    normalizedOptions.length > 0 ? normalizedOptions[0] : null,
  )
  const [imgFailed, setImgFailed] = useState(false)

  const effectivePriceNio = selectedVariant?.price_nio ?? product.price_nio ?? 0
  const effectivePriceUsd =
    selectedVariant?.price_usd ??
    product.price_usd ??
    (exchangeRate > 0 ? effectivePriceNio / exchangeRate : 0)

  const isNio = currency === 'NIO'
  const primaryPrice = isNio ? effectivePriceNio : effectivePriceUsd
  const primarySymbol = isNio ? 'C$' : '$'

  const unitLabel = product.unit ? (product.unit.toLowerCase().includes('libra') ? 'lb' : product.unit) : 'ud'

  const hasDiscount = Boolean(product.discount_percentage && product.discount_percentage > 0)
  const origPriceNio = product.original_price_nio ?? product.price_nio
  const origPriceUsd = product.original_price_usd ?? product.price_usd ?? (exchangeRate > 0 ? effectivePriceNio / exchangeRate : 0)
  const origDisplay = isNio ? origPriceNio : origPriceUsd

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border border-[#E4EBE2]/80">
      <div>
        {/* Product Image */}
        <div className="relative w-full aspect-square bg-[#F8FAFC] flex items-center justify-center overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenDetail?.(product)}
            className="absolute inset-0 flex items-center justify-center focus:outline-none cursor-pointer"
            aria-label={`Ver detalles de ${product.name}`}
          >
            {product.image_url && !imgFailed ? (
              <img
                src={product.image_url}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-[#F8FAFC] flex flex-col items-center justify-center p-4 text-center">
                <span className="text-4xl mb-2 select-none leading-none" aria-hidden="true">
                  🛒
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  EL DOMINGAZO
                </span>
              </div>
            )}
          </button>

          {hasDiscount && (
            <div className="absolute top-2 left-2 z-10 pointer-events-none">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1F4D3A] text-white text-xs font-bold tabular-nums shadow-xs">
                -{product.discount_percentage}%
              </span>
            </div>
          )}
        </div>

        {/* Brand + Title */}
        <div className="flex flex-col gap-1 px-3 pt-2.5 border-t border-[#E4EBE2]/70">
          {product.brand && (
            <span className="text-[10px] font-semibold text-[#525252] uppercase tracking-widest truncate">
              {product.brand}
            </span>
          )}

          <h3
            onClick={() => onOpenDetail?.(product)}
            className="font-medium text-[#161B18] text-sm leading-snug line-clamp-2 text-left hover:text-[#1F4D3A] transition-colors cursor-pointer"
          >
            {product.name}
          </h3>
        </div>

        {/* Variants Selector */}
        {normalizedOptions.length > 1 && (
          <div className="px-3 mt-2">
            <div className="flex flex-wrap gap-1">
              {normalizedOptions.map((opt, idx) => {
                const isSelected = selectedVariant?.name === opt.name
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedVariant(opt)}
                    className={`text-[11px] px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1F4D3A] text-white'
                        : 'bg-[#ECF1EA] text-[#161B18] hover:bg-[#DCE6DA]'
                    }`}
                  >
                    {opt.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Pricing & Circular Add-to-Cart Footer */}
      <div className="px-3 pb-3 pt-2 mt-auto">
        {cartQuantity > 0 ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-base font-bold text-[#1F4D3A] leading-tight tabular-nums whitespace-nowrap">
                {primarySymbol}{primaryPrice.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#6B7870] line-through tabular-nums truncate">
                  {primarySymbol}{origDisplay.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between bg-[#ECF1EA] rounded-full p-1 border border-[#D5DED2]">
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, cartQuantity - 1, selectedVariant?.name)}
                className="w-7 h-7 rounded-full bg-white hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-[#161B18] tabular-nums">
                {cartQuantity} <span className="text-[10px] font-normal text-[#526058]">{unitLabel}</span>
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, cartQuantity + 1, selectedVariant?.name)}
                className="w-7 h-7 rounded-full bg-[#1F4D3A] hover:bg-[#173B2C] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 min-w-0">
              <span className="text-base font-bold text-[#1F4D3A] leading-tight tabular-nums whitespace-nowrap">
                {primarySymbol}{primaryPrice.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#6B7870] line-through tabular-nums truncate">
                  {primarySymbol}{origDisplay.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              )}
              {!hasDiscount && (
                <span className="text-[11px] text-[#526058] whitespace-nowrap">
                  /{unitLabel}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onAddToCart(product, selectedVariant)}
              className="w-8 h-8 rounded-full bg-[#1F4D3A] hover:bg-[#173B2C] hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-xs transition-all cursor-pointer shrink-0 ml-auto"
              aria-label={`Agregar ${product.name} al carrito`}
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>
    </article>
  )
}