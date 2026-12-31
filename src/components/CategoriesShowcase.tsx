import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Tag } from 'lucide-react'
import { useStore } from '../store'
import { getCategoryImage, getCategoryIcon } from '../lib/categoryMedia'

interface CategoriesShowcaseProps {
  showHeader?: boolean
  className?: string
}

export const CategoriesShowcase: React.FC<CategoriesShowcaseProps> = ({
  showHeader = true,
  className = '',
}) => {
  const navigate = useNavigate()
  const { categories, categoryCounts, discountCount, setSelectedCategory } = useStore()

  const visibleCategories = categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)

  if (visibleCategories.length === 0 && discountCount === 0) return null

  const handleOpenCategory = (id: string) => {
    setSelectedCategory(id)
    navigate(`/categoria/${id}`)
  }

  return (
    <section className={`max-w-7xl mx-auto px-4 ${showHeader ? 'py-6 sm:py-8' : ''} ${className}`}>
      {showHeader && (
        <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#D5DED2]">
          <span className="w-1 h-6 rounded-full bg-[#1F4D3A]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#161B18] tracking-tight">
            Categorías
          </h2>
        </div>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5 sm:gap-4">
        {discountCount > 0 && (
          <button
            type="button"
            onClick={() => handleOpenCategory('offers')}
            className="bg-white rounded-2xl border border-[#D5DED2] p-2.5 sm:p-4 flex flex-col items-center justify-center gap-2 sm:gap-3 hover:border-[#4E7A5B] hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#1F4D3A] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <Tag className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
            <span className="text-[11px] sm:text-xs font-bold text-[#161B18] text-center leading-snug">
              Ofertas
            </span>
          </button>
        )}

        {visibleCategories.map((cat) => {
          const img = getCategoryImage(cat.name)
          const Icon = getCategoryIcon(cat.name)

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleOpenCategory(cat.id)}
              className="bg-white rounded-2xl border border-[#D5DED2] p-2.5 sm:p-4 flex flex-col items-center justify-center gap-2 sm:gap-3 hover:border-[#4E7A5B] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#ECF1EA] overflow-hidden flex items-center justify-center shrink-0">
                {img ? (
                  <img
                    src={img}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <Icon className="w-7 h-7 sm:w-9 sm:h-9 text-[#1F4D3A] group-hover:scale-105 transition-transform duration-200" />
                )}
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-[#161B18] text-center leading-snug line-clamp-2">
                {cat.name}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
