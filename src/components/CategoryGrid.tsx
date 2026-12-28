import React, { useMemo } from 'react'
import { LayoutGrid, Tag, Beef, Carrot, Milk, Package, Coffee, Fish, Snowflake, Sparkles, ShoppingBasket } from 'lucide-react'
import { Category } from '../types'

interface CategoryGridProps {
  categories: Category[]
  selectedCategory: string
  onSelectCategory: (id: string) => void
  totalProductsCount: number
  categoryCounts: Record<string, number>
  discountCount?: number
}

function getCategoryIcon(name: string) {
  const lower = name.toLowerCase()
  if (lower.includes('carne') || lower.includes('res') || lower.includes('cerdo') || lower.includes('pollo') || lower.includes('ave') || lower.includes('embutido') || lower.includes('chorizo')) {
    return Beef
  }
  if (lower.includes('fruta') || lower.includes('verdura') || lower.includes('vegetal') || lower.includes('hierba')) {
    return Carrot
  }
  if (lower.includes('lacte') || lower.includes('queso') || lower.includes('huevo') || lower.includes('leche')) {
    return Milk
  }
  if (lower.includes('bebida') || lower.includes('cafe') || lower.includes('jugo')) {
    return Coffee
  }
  if (lower.includes('pescado') || lower.includes('marisco')) {
    return Fish
  }
  if (lower.includes('congel') || lower.includes('helado')) {
    return Snowflake
  }
  if (lower.includes('aseo') || lower.includes('hogar') || lower.includes('personal')) {
    return Sparkles
  }
  if (lower.includes('abarrote') || lower.includes('grano') || lower.includes('despensa')) {
    return ShoppingBasket
  }
  return Package
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalProductsCount,
  categoryCounts,
  discountCount = 0,
}) => {
  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)
  }, [categories, categoryCounts])

  if (visibleCategories.length === 0 && discountCount === 0) return null

  return (
    <section className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-sm sm:text-base font-bold text-[#161B18] tracking-tight">
          Categorías
        </h2>
        {selectedCategory !== 'all' && selectedCategory !== 'offers' && (
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="text-xs text-[#1F4D3A] font-semibold hover:underline cursor-pointer"
          >
            Ver todas
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {/* Todos */}
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'all'
              ? 'border-[#1F4D3A] bg-[#1F4D3A] text-white'
              : 'border-[#D5DED2] bg-white text-[#161B18] hover:bg-[#ECF1EA] hover:border-[#4E7A5B]/50'
          }`}
        >
          <LayoutGrid className={`w-4 h-4 shrink-0 ${selectedCategory === 'all' ? 'text-[#DCE6DA]' : 'text-[#1F4D3A]'}`} />
          <span className="text-xs font-bold whitespace-nowrap">Todos</span>
          <span className={`text-[11px] font-medium tabular-nums ${selectedCategory === 'all' ? 'text-white/80' : 'text-[#526058]'}`}>
            {totalProductsCount}
          </span>
        </button>

        {/* Ofertas */}
        {discountCount > 0 && (
          <button
            type="button"
            onClick={() => onSelectCategory('offers')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer shrink-0 ${
              selectedCategory === 'offers'
                ? 'border-[#4E7A5B] bg-[#4E7A5B] text-white'
                : 'border-[#D5DED2] bg-[#ECF1EA] text-[#1F4D3A] hover:bg-[#DCE6DA]'
            }`}
          >
            <Tag className={`w-4 h-4 shrink-0 ${selectedCategory === 'offers' ? 'text-white' : 'text-[#4E7A5B]'}`} />
            <span className="text-xs font-bold whitespace-nowrap">Ofertas</span>
            <span className={`text-[11px] font-medium tabular-nums ${selectedCategory === 'offers' ? 'text-white/85' : 'text-[#4E7A5B]'}`}>
              {discountCount}
            </span>
          </button>
        )}

        {/* Categories */}
        {visibleCategories.map((cat) => {
          const count = categoryCounts[cat.id] || 0
          const isSelected = selectedCategory === cat.id
          const Icon = getCategoryIcon(cat.name)

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer shrink-0 ${
                isSelected
                  ? 'border-[#1F4D3A] bg-[#1F4D3A] text-white'
                  : 'border-[#D5DED2] bg-white text-[#161B18] hover:bg-[#ECF1EA] hover:border-[#4E7A5B]/50'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#DCE6DA]' : 'text-[#4E7A5B]'}`} />
              <span className="text-xs font-bold whitespace-nowrap">{cat.name}</span>
              <span className={`text-[11px] font-medium tabular-nums ${isSelected ? 'text-white/80' : 'text-[#526058]'}`}>
                {count}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}