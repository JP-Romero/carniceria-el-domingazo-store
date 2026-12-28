import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useStore } from '../store'
import { CategoriesShowcase } from '../components/CategoriesShowcase'

const CategoriesPage: React.FC = () => {
  const navigate = useNavigate()
  const { loading, setSelectedCategory } = useStore()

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
    <div className="max-w-7xl mx-auto py-8 sm:py-10">
      <div className="px-4">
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
      </div>

      <CategoriesShowcase showHeader={false} />
    </div>
  )
}

export default CategoriesPage
