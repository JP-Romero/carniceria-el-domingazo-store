import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Home, Tag } from 'lucide-react'
import { useStore } from '../store'
import { getCategoryImage, getCategoryIcon } from '../lib/categoryMedia'

const CategoriesPage: React.FC = () => {
  const navigate = useNavigate()
  const { loading, categories, categoryCounts, discountCount, setSelectedCategory } = useStore()

  const visibleCategories = categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)

  const handleOpenCategory = (id: string) => {
    setSelectedCategory(id)
    navigate(`/categoria/${id}`)
  }

  const handleGoHome = () => {
    setSelectedCategory('all')
    navigate('/')
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-[#1F4D3A]/20 border-t-[#1F4D3A] rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs text-[#526058]">Cargando categorías...</p>
      </div>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
      <div className="flex items-center gap-4 pb-3 mb-6 border-b border-[#D5DED2]">
        <button
          type="button"
          onClick={handleGoHome}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#D5DED2] text-[#161B18] hover:text-[#1F4D3A] hover:border-[#4E7A5B] hover:bg-[#ECF1EA] text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer shrink-0"
        >
          <Home className="w-4 h-4 text-[#1F4D3A]" />
          <span>Inicio</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="w-1 h-6 rounded-full bg-[#1F4D3A]" aria-hidden="true" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#161B18] tracking-tight">
            Categorías
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
        {discountCount > 0 && (
          <button
            type="button"
            onClick={() => handleOpenCategory('offers')}
            className="bg-white rounded-2xl border border-[#D5DED2] p-4 flex flex-col items-center justify-center gap-3 hover:border-[#4E7A5B] hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="w-20 h-20 rounded-xl bg-[#1F4D3A] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <Tag className="w-9 h-9" />
            </div>
            <span className="text-xs font-bold text-[#161B18] text-center leading-snug">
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
              className="bg-white rounded-2xl border border-[#D5DED2] p-4 flex flex-col items-center justify-center gap-3 hover:border-[#4E7A5B] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-xl bg-[#ECF1EA] overflow-hidden flex items-center justify-center shrink-0">
                {img ? (
                  <img
                    src={img}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <Icon className="w-9 h-9 text-[#1F4D3A] group-hover:scale-105 transition-transform duration-200" />
                )}
              </div>
              <span className="text-xs font-bold text-[#161B18] text-center leading-snug line-clamp-2">
                {cat.name}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CategoriesPage
