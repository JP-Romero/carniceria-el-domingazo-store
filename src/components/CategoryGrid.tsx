import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Menu, Tag } from 'lucide-react'
import { Category } from '../types'
import { getCategoryIcon } from '../lib/categoryMedia'
import { useStore } from '../store'

interface CategoryGridProps {
  categories: Category[]
  selectedCategory: string
  onSelectCategory: (id: string) => void
  totalProductsCount: number
  categoryCounts: Record<string, number>
  discountCount?: number
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  discountCount = 0,
}) => {
  const navigate = useNavigate()
  const { openMenu } = useStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)
  }, [categories, categoryCounts])

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    updateScrollButtons()
    const rafId = requestAnimationFrame(updateScrollButtons)

    el.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateScrollButtons)
      : null
    observer?.observe(el)

    return () => {
      cancelAnimationFrame(rafId)
      el.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
      observer?.disconnect()
    }
  }, [visibleCategories.length, discountCount, updateScrollButtons])

  if (visibleCategories.length === 0 && discountCount === 0) return null

  const handleScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -260, behavior: 'smooth' })
  }

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 260, behavior: 'smooth' })
  }

  return (
    <section className="max-w-7xl mx-auto">
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Menu Button (moved from Navbar to the left of categories) */}
        <button
          type="button"
          onClick={openMenu}
          aria-label="Categorías"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#161B18] hover:text-[#1F4D3A] hover:bg-[#ECF1EA] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Menu className="w-4 h-4" />
          <span>Categorías</span>
        </button>

        {/* Ver todas -> /categorias (solo tarjetas de categorías con imagen, sin cantidades) */}
        <button
          type="button"
          onClick={() => navigate('/categorias')}
          className="inline-flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 text-xs font-bold text-[#1F4D3A] hover:text-[#173B2C] whitespace-nowrap shrink-0 cursor-pointer border-l border-r border-[#D5DED2]"
        >
          <span>Todas</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {/* Left Scroll Button (shown only after scrolling forward) */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={handleScrollLeft}
            aria-label="Desplazar categorías atrás"
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#D5DED2] text-[#161B18] hover:bg-[#ECF1EA] shadow-2xs shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {/* Scrollable category links without product counts */}
        <div
          ref={scrollRef}
          className="flex items-center gap-1 overflow-x-auto no-scrollbar flex-1 min-w-0"
        >
          {discountCount > 0 && (
            <button
              type="button"
              onClick={() => onSelectCategory('offers')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'offers'
                  ? 'bg-[#1F4D3A] text-white'
                  : 'text-[#161B18] hover:bg-[#ECF1EA] hover:text-[#1F4D3A]'
              }`}
            >
              <Tag className={`w-3.5 h-3.5 shrink-0 ${selectedCategory === 'offers' ? 'text-white' : 'text-[#4E7A5B]'}`} />
              <span>Ofertas</span>
            </button>
          )}

          {visibleCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id
            const Icon = getCategoryIcon(cat.name)

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#1F4D3A] text-white'
                    : 'text-[#161B18] hover:bg-[#ECF1EA] hover:text-[#1F4D3A]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#DCE6DA]' : 'text-[#4E7A5B]'}`} />
                <span>{cat.name}</span>
              </button>
            )
          })}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <button
            type="button"
            onClick={handleScrollRight}
            aria-label="Desplazar categorías adelante"
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#D5DED2] text-[#161B18] hover:bg-[#ECF1EA] shadow-2xs shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  )
}