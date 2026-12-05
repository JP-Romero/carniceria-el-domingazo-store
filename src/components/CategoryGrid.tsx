import React, { useMemo } from 'react'
import { Category } from '../types'

interface CategoryGridProps {
  categories: Category[]
  selectedCategory: string
  onSelectCategory: (id: string) => void
  totalProductsCount: number
  categoryCounts: Record<string, number>
  discountCount?: number
}

const CATEGORY_NAMES: Record<string, string> = {
  'carnes': 'CARNES',
  'res': 'RES',
  'cerdo': 'CERDO',
  'pollo': 'POLLO',
  'aves': 'Aves',
  'embutidos': 'EMBUTIDOS',
  'chorizo': 'CHORIZO',
  'frutas': 'FRUTAS',
  'verduras': 'VERDURAS',
  'vegetales': 'Verduras',
  'lacteos': 'LACTEOS',
  'queso': 'Queso',
  'abarrotes': 'ABARROTES',
  'granos': 'GRANOS',
  'bebidas': 'BEBIDAS',
  'panaderia': 'PANADERÍA',
  'pan': 'PAN',
  'congelados': 'CONGELADOS',
  'congelado': 'CONGELADO',
  'pescado': 'PESCADO',
  'mariscos': 'MARISCOS',
  'mascotas': 'MASCOTAS',
  'aseo': ' ASEO',
  'hogar': 'HOGAR',
  'personal': 'PERSONAL',
  'default': 'CATÁLOGO',
}

function getCategoryImage(name: string): string | undefined {
  const lower = name.toLowerCase()
  // Priortiy: use Unsplash-like placeholder images organized by category type
  if (lower.includes('carne') || lower.includes('res') || lower.includes('cerdo') || lower.includes('pollo') || lower.includes('ave')) {
    return `https://images.unsplash.com/photo-1607623814075-e51df35b6f82?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('fruta') || lower.includes('verdura') || lower.includes('vegetal')) {
    return `https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('lacte') || lower.includes('queso') || lower.includes('huevo') || lower.includes('leche')) {
    return `https://images.unsplash.com/photo-1550583724-b2692b85b4150?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('abe') || lower.includes('miel') || lower.includes('accesorios')) {
    return `https://images.unsplash.com/photo-1546527868-e85b3d3a7c7a?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('personal') || lower.includes('cuidado')) {
    return `https://images.unsplash.com/photo-1545939106423-0f4f28e7b673?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('pan') || lower.includes('repost') || lower.includes('tortilla')) {
    return `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('congel') || lower.includes('helado')) {
    return `https://images.unsplash.com/photo-1580217885578-da5f5e7b6b7f?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('mascota') || lower.includes('pet')) {
    return `https://images.unsplash.com/photo-1546527868-e85b3d3a7c7a?w=400&h=400&fit=crop&fm=jpg`
  }
  if (lower.includes('personal') || lower.includes('aseo') || lower.includes('hogar')) {
    return `https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop&fm=jpg`
  }
  return undefined
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, selectedCategory, onSelectCategory, totalProductsCount, categoryCounts, discountCount = 0 }) => {
  // Filter categories that have products
  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)
  }, [categories, categoryCounts])

  if (visibleCategories.length === 0 && discountCount === 0) return null

  return (
    <section className="max-w-7xl mx-auto px-4 pt-6 pb-4">
      {/* Section Title */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
          Nuestras Categorías
        </h2>
        {selectedCategory !== 'all' && selectedCategory !== 'offers' && (
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="text-xs text-[#8b1e1e] font-bold hover:underline"
          >
            Ver todas
          </button>
        )}
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9 xl:grid-cols-10 gap-3 sm:gap-4">
        {/* "Todos" Card */}
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer group ${selectedCategory === 'all' ? 'border-[#8b1e1e] bg-[#8b1e1e] text-white shadow-md' : 'border-slate-200 bg-white text-slate-700 border-gray-200 hover:border-[#8b1e1e]/40 hover:shadow-md hover:-translate-y-0.5'}`}
        >
          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl transition-all ${selectedCategory === 'all' ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-red-50'}`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-6 h-6 sm:w-7 sm:h-7 ${selectedCategory === 'all' ? 'text-white' : 'text-[#8b1e1e]'}`}
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5L2-5z"/>
            </svg>
          </div>
          <div className="text-center">
            <span className={`block text-[10px] sm:text-xs font-bold leading-tight ${selectedCategory === 'all' ? 'text-white' : 'text-slate-800'}`}>Todos</span>
            <span className={`block text-[9px] sm:text-[10px] font-semibold ${selectedCategory === 'all' ? 'text-white/80' : 'text-slate-400'}`}>
              {totalProductsCount} prod.
            </span>
          </div>
        </button>

        {/* Ofertas Card */}
        {discountCount > 0 && (
          <button
            type="button"
            onClick={() => onSelectCategory('offers')}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer group ${selectedCategory === 'offers' ? 'border-red-600 bg-red-600 text-white shadow-md' : 'border-red-100 bg-red-50/50 text-red-700 border-gray-200 hover:border-red-300 hover:shadow-md hover:-translate-y-0.5'}`}
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl overflow-hidden transition-all ${selectedCategory === 'offers' ? 'bg-white/20' : 'bg-red-100 group-hover:bg-red-200'}`}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`w-6 h-6 sm:w-7 sm:h-7 ${selectedCategory === 'offers' ? 'text-white' : 'text-red-600'}`}
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM8 12l-4 4 1.41 1.41L11 9.41V17h2v-5.58l3.09-3.09L15.5 5.5l-1.99-1.99L11 7.08l1.41 1.41L8 12z"/>
              </svg>
            </div>
            <div className="text-center min-w-0">
              <span className={`block text-[10px] sm:text-xs font-bold leading-tight truncate max-w-full ${selectedCategory === 'offers' ? 'text-white' : 'text-red-700'}`}>🔥 Ofertas</span>
              <span className={`block text-[9px] sm:text-[10px] font-semibold ${selectedCategory === 'offers' ? 'text-white/80' : 'text-red-400'}`}>
                {discountCount} prod.
              </span>
            </div>
          </button>
        )}

        {/* Category Cards */}
        {visibleCategories.map((cat) => {
          const count = categoryCounts[cat.id] || 0
          const isSelected = selectedCategory === cat.id
          const icon = CATEGORY_NAMES[cat.name] || 'CATÁLOGO'

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer group ${isSelected ? 'border-[#8b1e1e] bg-[#8b1e1e] text-white shadow-md' : 'border-slate-200 bg-white text-slate-700 border-gray-200 hover:border-[#8b1e1e]/40 hover:shadow-md hover:-translate-y-0.5'}`}
            >
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center overflow-hidden transition-all ${isSelected ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-red-50'}`}
              >
                {getCategoryImage(cat.name) ? (
                  <img
                    src={getCategoryImage(cat.name)}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                ) : (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-8 h-8 sm:w-9 sm:h-9 selected:${isSelected ? 'text-white' : 'text-[#8b1e1e]'}`}
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5L2-5z"/>
                  </svg>
                )}
              </div>
              <div className="text-center min-w-0">
                <span className={`block text-[10px] sm:text-xs font-bold leading-tight truncate max-w-full ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                  {cat.name}
                </span>
                <span className={`block text-[9px] sm:text-[10px] font-semibold ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                  {count} prod.
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}