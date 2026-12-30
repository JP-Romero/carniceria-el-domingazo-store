import React, { useState } from 'react'
import { Plus, Minus, ShoppingCart } from 'lucide-react'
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
    <div className="product-card flex flex-col justify-between overflow-hidden bg-white p-3.5 sm:p-4 group relative">
      <div>
        {/* Product Image */}
        <div className="relative w-full aspect-4/3 rounded-xl bg-[#ECF1EA] flex items-center justify-center overflow-hidden mb-3">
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
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#1F4D3A] text-white text-[11px] font-bold tabular-nums">
                -{product.discount_percentage}%
              </span>
            </div>
          )}
        </div>

        {/* Clean Metadata + Title */}
        <div className="space-y-1">
          {(product.brand || (product.stock !== null && product.stock !== undefined)) && (
            <div className="flex items-center gap-1.5 text-[11px] text-[#526058]">
              {product.brand && (
                <span className="font-semibold text-[#4E7A5B] truncate">{product.brand}</span>
              )}
              {product.brand && product.stock !== null && product.stock !== undefined && (
                <span aria-hidden="true">·</span>
              )}
              {product.stock !== null && product.stock !== undefined && (
                <span className={product.stock > 0 ? 'text-[#4E7A5B] font-medium' : 'text-[#8B5A2B] font-medium'}>
                  {product.stock > 0 ? 'Disponible' : 'Bajo pedido'}
                </span>
              )}
            </div>
          )}

          <h4
            onClick={() => onOpenDetail?.(product)}
            className="font-bold text-[#161B18] text-sm leading-snug line-clamp-2 text-left hover:text-[#1F4D3A] transition-colors cursor-pointer"
          >
            {product.name}
          </h4>
        </div>

        {/* Variants Selector */}
        {normalizedOptions.length > 1 && (
          <div className="mt-2.5">
            <div className="flex flex-wrap gap-1">
              {normalizedOptions.map((opt, idx) => {
                const isSelected = selectedVariant?.name === opt.name
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedVariant(opt)}
                    className={`text-[11px] px-2 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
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

      {/* Pricing & Cart Controls */}
      <div className="pt-3 border-t border-[#E4EBE2] mt-3 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            {hasDiscount && (
              <div className="text-[11px] text-[#6B7870] line-through tabular-nums">
                {primarySymbol} {origDisplay.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            )}
            <div className="text-base font-bold text-[#1F4D3A] leading-tight tabular-nums">
              {primarySymbol} {primaryPrice.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-xs font-normal text-[#526058] ml-1">/{unitLabel}</span>
            </div>
          </div>
          <div className="text-[11px] text-[#526058] font-medium tabular-nums">
            ≈ {isNio ? '$' : 'C$'} {(isNio ? effectivePriceUsd : effectivePriceNio).toLocaleString(isNio ? 'en-US' : 'es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        {cartQuantity > 0 ? (
          <div className="flex items-center justify-between bg-[#ECF1EA] rounded-xl p-1 border border-[#D5DED2]">
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity - 1, selectedVariant?.name)}
              className="w-8 h-8 rounded-lg bg-white hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Disminuir cantidad"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-[#161B18] leading-none tabular-nums">
                {cartQuantity}
              </span>
              <span className="text-[10px] text-[#526058] leading-none mt-0.5">
                {unitLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity + 1, selectedVariant?.name)}
              className="w-8 h-8 rounded-lg bg-[#1F4D3A] hover:bg-[#173B2C] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Aumentar cantidad"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedVariant)}
            className="w-full flex items-center justify-center gap-2 bg-[#1F4D3A] hover:bg-[#173B2C] active:scale-[0.98] text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-[#DCE6DA]" />
            <span>Agregar</span>
          </button>
        )}
      </div>
    </div>
  )
}