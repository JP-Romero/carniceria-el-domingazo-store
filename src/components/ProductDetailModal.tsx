import React, { useState, useEffect } from 'react'
import { Plus, Minus, ShoppingCart, X, ShieldCheck, Truck, Leaf } from 'lucide-react'
import { Product, ProductVariantOption } from '../types'

interface ProductDetailModalProps {
  product: Product | null
  currency: 'NIO' | 'USD'
  exchangeRate: number
  cartQuantity: number
  onClose: () => void
  onAddToCart: (product: Product, selectedVariant?: ProductVariantOption | null) => void
  onUpdateQuantity: (productId: string, quantity: number, variantName?: string | null) => void
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  exchangeRate,
  cartQuantity,
  onClose,
  onAddToCart,
  onUpdateQuantity,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariantOption | null>(null)
  const [detailQuantity, setDetailQuantity] = useState(1)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    if (product) {
      const hasVariants = product.variants && product.variants.length > 0 && product.variants[0].options?.length > 0
      const firstVariantGroup = hasVariants ? product.variants![0] : null
      const normalizedOptions: ProductVariantOption[] = (firstVariantGroup?.options || []).map((opt) => {
        if (typeof opt === 'string') {
          return { name: opt, price_nio: product.price_nio, price_usd: product.price_usd || undefined }
        }
        return opt
      })
      setSelectedVariant(normalizedOptions.length > 0 ? normalizedOptions[0] : null)
      setDetailQuantity(1)
      setImgFailed(false)
    }
  }, [product?.id])

  if (!product) return null

  const hasVariants = product.variants && product.variants.length > 0 && product.variants[0].options?.length > 0
  const firstVariantGroup = hasVariants ? product.variants![0] : null

  const normalizedOptions: ProductVariantOption[] = (firstVariantGroup?.options || []).map((opt) => {
    if (typeof opt === 'string') {
      return { name: opt, price_nio: product.price_nio, price_usd: product.price_usd || undefined }
    }
    return opt
  })

  const effectivePriceNio = selectedVariant?.price_nio ?? product.price_nio ?? 0
  const effectivePriceUsd = selectedVariant?.price_usd ?? product.price_usd ?? (exchangeRate > 0 ? effectivePriceNio / exchangeRate : 0)
  const isNio = currency === 'NIO'
  const primaryPrice = isNio ? effectivePriceNio : effectivePriceUsd
  const primarySymbol = isNio ? 'C$' : '$'
  const unitLabel = product.unit ? (product.unit.toLowerCase().includes('libra') ? 'lb' : product.unit) : 'ud'

  const origPriceNio = product.original_price_nio ?? product.price_nio
  const origPriceUsd = product.original_price_usd ?? product.price_usd ?? (exchangeRate > 0 ? origPriceNio / exchangeRate : 0)
  const origDisplay = isNio ? origPriceNio : origPriceUsd
  const hasDiscount = Boolean(product.discount_percentage && product.discount_percentage > 0)

  const handleDetailAdd = () => {
    for (let i = 0; i < detailQuantity; i++) {
      onAddToCart(product, selectedVariant)
    }
    onClose()
  }

  const handleDetailQuantityChange = (newQty: number) => {
    if (newQty <= 0) {
      onClose()
      return
    }
    onUpdateQuantity(product.id, newQty, selectedVariant?.name)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-[#161B18]/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="fixed inset-0 flex items-center justify-center p-4 sm:p-8">
        <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-[#D5DED2]">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#ECF1EA] hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col sm:flex-row overflow-y-auto">
            <div className="w-full sm:w-2/5 bg-[#ECF1EA] flex items-center justify-center p-6 sm:p-8 shrink-0">
              {product.image_url && !imgFailed ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full max-w-[280px] aspect-square object-contain rounded-2xl"
                />
              ) : (
                <div className="w-full max-w-[280px] aspect-square rounded-2xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-5xl mb-3 select-none leading-none" aria-hidden="true">
                    🛒
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    EL DOMINGAZO
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 p-6 sm:p-8 overflow-y-auto">
              {(product.brand || hasDiscount) && (
                <div className="flex items-center gap-2 mb-2 text-xs font-semibold">
                  {product.brand && (
                    <span className="text-[#4E7A5B]">{product.brand}</span>
                  )}
                  {product.brand && hasDiscount && <span className="text-[#526058]">·</span>}
                  {hasDiscount && (
                    <span className="text-[#1F4D3A] font-bold">
                      -{product.discount_percentage}% descuento
                    </span>
                  )}
                </div>
              )}

              <h2 className="text-xl sm:text-2xl font-bold text-[#161B18] leading-tight mb-3">
                {product.name}
              </h2>

              <div className="mb-4">
                {hasDiscount && (
                  <div className="text-sm text-[#6B7870] line-through tabular-nums mb-0.5">
                    {primarySymbol} {origDisplay.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    <span className="text-xs ml-1">/{unitLabel}</span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#1F4D3A] tabular-nums">
                    {primarySymbol} {primaryPrice.toLocaleString(isNio ? 'es-NI' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="text-sm text-[#526058] font-medium">/{unitLabel}</span>
                </div>
                <div className="text-sm text-[#526058] mt-1 tabular-nums">
                  ≈ {isNio ? '$' : 'C$'} {(isNio ? effectivePriceUsd : effectivePriceNio).toLocaleString(isNio ? 'en-US' : 'es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>

              {normalizedOptions.length > 1 && (
                <div className="mb-4">
                  <label className="text-xs font-bold text-[#161B18] block mb-2">
                    Presentación / Corte:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {normalizedOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedVariant(opt)}
                        className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                          selectedVariant?.name === opt.name
                            ? 'bg-[#1F4D3A] text-white font-semibold'
                            : 'bg-[#ECF1EA] text-[#161B18] hover:bg-[#DCE6DA]'
                        }`}
                      >
                        {opt.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.stock !== null && product.stock !== undefined && (
                <div className="text-xs font-semibold mb-4 text-[#4E7A5B]">
                  {product.stock > 0 ? 'Disponible en tienda — Listo para despacho' : 'Bajo pedido'}
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-[#ECF1EA]">
                  <ShieldCheck className="w-4 h-4 text-[#1F4D3A]" />
                  <span className="text-[11px] text-[#526058] font-medium text-center">Calidad</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-[#ECF1EA]">
                  <Truck className="w-4 h-4 text-[#1F4D3A]" />
                  <span className="text-[11px] text-[#526058] font-medium text-center">A domicilio</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-[#ECF1EA]">
                  <Leaf className="w-4 h-4 text-[#4E7A5B]" />
                  <span className="text-[11px] text-[#526058] font-medium text-center">Fresco hoy</span>
                </div>
              </div>

              {cartQuantity > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-[#ECF1EA] rounded-xl p-1.5 border border-[#D5DED2]">
                      <button
                        type="button"
                        onClick={() => handleDetailQuantityChange(cartQuantity - 1)}
                        className="w-9 h-9 rounded-lg bg-white hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center cursor-pointer"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-base font-bold text-[#161B18] px-2 min-w-[32px] text-center tabular-nums">
                        {cartQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDetailQuantityChange(cartQuantity + 1)}
                        className="w-9 h-9 rounded-lg bg-[#1F4D3A] hover:bg-[#173B2C] text-white flex items-center justify-center cursor-pointer"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-[#526058] font-semibold">
                      {unitLabel} en tu carrito
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 bg-[#4E7A5B] hover:bg-[#3F664B] text-white font-bold rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Seguir comprando
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-[#ECF1EA] rounded-xl p-1.5 border border-[#D5DED2]">
                      <button
                        type="button"
                        onClick={() => setDetailQuantity(Math.max(1, detailQuantity - 1))}
                        className="w-9 h-9 rounded-lg bg-white hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center cursor-pointer"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-base font-bold text-[#161B18] px-2 min-w-[32px] text-center tabular-nums">
                        {detailQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDetailQuantity(detailQuantity + 1)}
                        className="w-9 h-9 rounded-lg bg-white hover:bg-[#DCE6DA] text-[#161B18] flex items-center justify-center cursor-pointer"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-[#526058] font-semibold tabular-nums">
                      {detailQuantity} × {primarySymbol} {primaryPrice.toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleDetailAdd}
                    className="w-full flex items-center justify-center gap-2 bg-[#1F4D3A] hover:bg-[#173B2C] active:scale-[0.98] text-white font-bold py-3.5 px-6 rounded-xl text-sm sm:text-base transition-all cursor-pointer tabular-nums"
                  >
                    <ShoppingCart className="w-5 h-5 text-[#DCE6DA]" />
                    <span>Agregar al carrito — {primarySymbol} {(primaryPrice * detailQuantity).toFixed(2)}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}