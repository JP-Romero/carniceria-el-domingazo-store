import React, { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { SortOption } from './SortBar'

interface FilterSidebarProps {
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  onlyInStock: boolean
  onToggleInStock: (checked: boolean) => void
  maxPrice: number | null
  maxSliderLimit: number
  onMaxPriceChange: (price: number | null) => void
  availableBrands: string[]
  selectedBrands: string[]
  onToggleBrand: (brand: string) => void
}

const SIDEBAR_SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Relevancia' },
  { value: 'price_asc', label: 'Precio: menor a mayor' },
  { value: 'price_desc', label: 'Precio: mayor a menor' },
  { value: 'discount', label: 'Mayor descuento' },
  { value: 'name_asc', label: 'Nombre A–Z' },
]

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  sortBy,
  onSortChange,
  onlyInStock,
  onToggleInStock,
  maxPrice,
  maxSliderLimit,
  onMaxPriceChange,
  availableBrands,
  selectedBrands,
  onToggleBrand,
}) => {
  const [brandQuery, setBrandQuery] = useState('')

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase()
    if (!q) return availableBrands
    return availableBrands.filter((b) => b.toLowerCase().includes(q))
  }, [availableBrands, brandQuery])

  const effectiveMax = maxPrice ?? maxSliderLimit

  return (
    <div className="flex flex-col gap-6 bg-white rounded-2xl p-4 shadow-sm border border-[#E4EBE2]">
      <h2 className="font-semibold text-sm uppercase tracking-wider text-[#526058]">
        Filtros
      </h2>

      {/* Ordenar por */}
      <div>
        <h3 className="text-sm font-semibold text-[#161B18] mb-2">Ordenar por</h3>
        <div className="flex flex-col gap-1.5">
          {SIDEBAR_SORT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-[#2A332D] cursor-pointer select-none"
            >
              <input
                type="radio"
                name="sidebarSortBy"
                value={opt.value}
                checked={sortBy === opt.value}
                onChange={() => onSortChange(opt.value)}
                className="accent-[#1F4D3A] cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Disponibilidad */}
      <div>
        <h3 className="text-sm font-semibold text-[#161B18] mb-2">Disponibilidad</h3>
        <label className="flex items-center gap-2 text-sm text-[#2A332D] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => onToggleInStock(e.target.checked)}
            className="accent-[#1F4D3A] rounded cursor-pointer"
          />
          <span>Solo en stock</span>
        </label>
      </div>

      {/* Precio máximo */}
      <div>
        <label
          htmlFor="price-range-input"
          className="text-sm font-semibold text-[#161B18] mb-2 block"
        >
          Precio máximo
        </label>
        <input
          id="price-range-input"
          type="range"
          min={0}
          max={maxSliderLimit}
          step={10}
          value={effectiveMax}
          onChange={(e) => {
            const val = Number(e.target.value)
            onMaxPriceChange(val >= maxSliderLimit ? null : val)
          }}
          className="w-full accent-[#1F4D3A] cursor-pointer"
        />
        <div className="flex justify-between text-xs text-[#526058] mt-1 tabular-nums">
          <span>C$0</span>
          <span className="font-medium text-[#161B18]">
            C${effectiveMax.toLocaleString('es-NI')}
          </span>
          <span>C${maxSliderLimit.toLocaleString('es-NI')}</span>
        </div>
      </div>

      {/* Marca */}
      {availableBrands.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-[#161B18] mb-2">Marca</h3>
          <div className="relative mb-2.5">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              placeholder="Buscar"
              aria-label="Buscar marca"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-3 py-2 text-sm text-[#161B18] placeholder-gray-400 focus:outline-none focus:border-[#1F4D3A] focus:ring-2 focus:ring-[#1F4D3A]/20 focus:bg-white transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
            {filteredBrands.length > 0 ? (
              filteredBrands.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-2 text-sm text-[#2A332D] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => onToggleBrand(brand)}
                    className="accent-[#1F4D3A] rounded cursor-pointer shrink-0"
                  />
                  <span className="truncate">{brand}</span>
                </label>
              ))
            ) : (
              <p className="text-xs text-[#6B7870] py-1">Sin marcas coincidentes</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
