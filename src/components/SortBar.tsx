import React from 'react'
import { ArrowDownUp, Tag, SlidersHorizontal, X } from 'lucide-react'

export type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'discount' | 'stock'

export type PriceFilter = 'all' | 'under_50' | '50_to_100' | '100_to_200' | 'over_200'

interface SortBarProps {
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  priceFilter: PriceFilter
  onPriceFilterChange: (filter: PriceFilter) => void
  onlyDiscounts: boolean
  onToggleDiscounts: () => void
  discountCount: number
  totalCount: number
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price_asc', label: 'Precio: Menor a Mayor' },
  { value: 'price_desc', label: 'Precio: Mayor a Menor' },
  { value: 'name_asc', label: 'Nombre: A a Z' },
  { value: 'name_desc', label: 'Nombre: Z a A' },
  { value: 'discount', label: 'Mayor Descuento' },
  { value: 'stock', label: 'Disponibilidad' },
]

const PRICE_FILTERS: { value: PriceFilter; label: string }[] = [
  { value: 'all', label: 'Todos los precios' },
  { value: 'under_50', label: 'Menos de C$50' },
  { value: '50_to_100', label: 'C$50 - C$100' },
  { value: '100_to_200', label: 'C$100 - C$200' },
  { value: 'over_200', label: 'Más de C$200' },
]

export const SortBar: React.FC<SortBarProps> = ({
  sortBy,
  onSortChange,
  priceFilter,
  onPriceFilterChange,
  onlyDiscounts,
  onToggleDiscounts,
  discountCount,
  totalCount,
}) => {
  const hasActiveFilters = priceFilter !== 'all' || onlyDiscounts || sortBy !== 'featured'

  return (
    <div className="mb-5 space-y-3">
      {/* Top Row: Sort + Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Sort Dropdown */}
        <div className="relative">
          <ArrowDownUp className="w-3.5 h-3.5 text-[#4E7A5B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="pl-9 pr-8 py-2 bg-white border border-[#D5DED2] rounded-xl text-xs font-semibold text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A] cursor-pointer appearance-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Discount Toggle */}
        <button
          type="button"
          onClick={onToggleDiscounts}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
            onlyDiscounts
              ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]'
              : 'bg-white text-[#161B18] border-[#D5DED2] hover:border-[#4E7A5B] hover:text-[#1F4D3A]'
          }`}
        >
          <Tag className="w-3.5 h-3.5" />
          <span>Ofertas</span>
          {discountCount > 0 && (
            <span className={`text-[11px] font-bold tabular-nums ${
              onlyDiscounts ? 'text-[#DCE6DA]' : 'text-[#4E7A5B]'
            }`}>
              · {discountCount}
            </span>
          )}
        </button>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              onSortChange('featured')
              onPriceFilterChange('all')
              if (onlyDiscounts) onToggleDiscounts()
            }}
            className="inline-flex items-center gap-1 px-2.5 py-2 text-xs text-[#526058] hover:text-[#1F4D3A] font-medium transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span className="hidden sm:inline">Limpiar</span>
          </button>
        )}

        {/* Result Count */}
        <span className="ml-auto text-xs text-[#526058] font-medium hidden sm:inline tabular-nums">
          {totalCount} producto{totalCount !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Price Filter Segmented Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#4E7A5B] mr-1" />
        {PRICE_FILTERS.map((pf) => (
          <button
            key={pf.value}
            type="button"
            onClick={() => onPriceFilterChange(pf.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              priceFilter === pf.value
                ? 'bg-[#1F4D3A] text-white'
                : 'bg-[#ECF1EA] text-[#161B18] hover:bg-[#DCE6DA]'
            }`}
          >
            {pf.label}
          </button>
        ))}
      </div>
    </div>
  )
}