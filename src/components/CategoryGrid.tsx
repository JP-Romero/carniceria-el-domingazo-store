import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Menu, Tag } from 'lucide-react'
import { Category } from '../types'
import { getCategoryIcon, getCategorySubcategories } from '../lib/categoryMedia'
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
  const { products, setSearchQuery } = useStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const [activeMenuCategoryId, setActiveMenuCategoryId] = useState<string>('')

  const visibleCategories = useMemo(() => {
    return categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0)
  }, [categories, categoryCounts])

  useEffect(() => {
    if (!isMegaMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMegaMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMegaMenuOpen])

  const handleToggleMegaMenu = () => {
    if (!isMegaMenuOpen) {
      const initialId =
        selectedCategory && selectedCategory !== 'all'
          ? selectedCategory
          : visibleCategories[0]?.id || (discountCount > 0 ? 'offers' : '')
      setActiveMenuCategoryId(initialId)
    }
    setIsMegaMenuOpen((prev) => !prev)
  }

  const activeCategory = useMemo(() => {
    if (activeMenuCategoryId === 'offers') return null
    return visibleCategories.find((c) => c.id === activeMenuCategoryId) || visibleCategories[0] || null
  }, [activeMenuCategoryId, visibleCategories])

  const activeSubItems = useMemo(() => {
    if (activeMenuCategoryId === 'offers') {
      return products
        .filter((p) => p.discount_percentage && p.discount_percentage > 0)
        .map((p) => ({ label: p.name, productId: p.id }))
        .sort((a, b) => a.label.localeCompare(b.label, 'es', { sensitivity: 'base' }))
    }
    if (!activeCategory) return []
    const catProducts = products.filter((p) => p.category_id === activeCategory.id)
    return getCategorySubcategories(activeCategory.name, catProducts)
  }, [activeMenuCategoryId, activeCategory, products])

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
    <section ref={containerRef} className="max-w-7xl mx-auto relative">
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Mega-Menu Trigger Button (La Colonia style) */}
        <button
          type="button"
          onClick={handleToggleMegaMenu}
          aria-expanded={isMegaMenuOpen}
          aria-label="Categorías"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#1F4D3A] hover:bg-[#173B2C] text-white transition-colors cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
        >
          <Menu className="w-4 h-4" />
          <span>Categorías</span>
        </button>

        {/* Ver todas -> /categorias */}
        <button
          type="button"
          onClick={() => {
            setIsMegaMenuOpen(false)
            navigate('/categorias')
          }}
          className="inline-flex items-center gap-1.5 pl-2 pr-3 py-1.5 text-xs font-bold text-[#1F4D3A] hover:text-[#173B2C] whitespace-nowrap shrink-0 cursor-pointer border-r border-[#D5DED2]"
        >
          <span>Ver todas</span>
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

      {/* La Colonia-style Categories Mega-Menu Modal */}
      {isMegaMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-[#161B18]/20 z-40"
            onClick={() => setIsMegaMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Menú de categorías"
            className="absolute left-0 top-full mt-2 w-full max-w-[780px] bg-white rounded-xl shadow-2xl border border-[#D5DED2] z-50 overflow-hidden flex flex-col sm:flex-row"
          >
            {/* Left Column: Main Categories */}
            <div className="w-full sm:w-60 md:w-64 border-b sm:border-b-0 sm:border-r border-[#E4EBE2] max-h-[38vh] sm:max-h-[480px] overflow-y-auto overscroll-contain py-1.5 bg-white shrink-0">
              {discountCount > 0 && (
                <button
                  type="button"
                  onMouseEnter={() => setActiveMenuCategoryId('offers')}
                  onClick={() => setActiveMenuCategoryId('offers')}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                    activeMenuCategoryId === 'offers'
                      ? 'bg-[#ECF1EA]/70 text-[#1F4D3A] font-bold'
                      : 'text-[#2A332D] hover:bg-[#F6F8F5] font-medium'
                  }`}
                >
                  <span>Ofertas</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                </button>
              )}

              {visibleCategories.map((cat) => {
                const isActive = activeMenuCategoryId !== 'offers' && activeCategory?.id === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveMenuCategoryId(cat.id)}
                    onClick={() => setActiveMenuCategoryId(cat.id)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#ECF1EA]/70 text-[#1F4D3A] font-bold'
                        : 'text-[#2A332D] hover:bg-[#F6F8F5] font-medium'
                    }`}
                  >
                    <span className="truncate pr-2">{cat.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </button>
                )
              })}
            </div>

            {/* Right Column: "Ver todo en ..." + alphabetical columns */}
            <div className="flex-1 p-5 sm:p-6 max-h-[42vh] sm:max-h-[480px] overflow-y-auto overscroll-contain bg-white">
              <button
                type="button"
                onClick={() => {
                  const targetId = activeMenuCategoryId === 'offers' ? 'offers' : activeCategory?.id
                  if (!targetId) return
                  setSearchQuery('')
                  onSelectCategory(targetId)
                  setIsMegaMenuOpen(false)
                }}
                className="text-sm font-bold text-[#161B18] hover:text-[#1F4D3A] mb-4 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>
                  Ver todo en {activeMenuCategoryId === 'offers' ? 'Ofertas' : activeCategory?.name || 'Categoría'}
                </span>
              </button>

              {activeSubItems.length > 0 ? (
                <div className="columns-1 sm:columns-2 gap-x-8">
                  {activeSubItems.map((item, idx) => (
                    <button
                      key={`${item.label}-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsMegaMenuOpen(false)
                        if (item.productId) {
                          setSearchQuery('')
                          navigate(`/producto/${item.productId}`)
                        } else if (activeCategory) {
                          setSearchQuery(item.searchTerm || '')
                          navigate(`/categoria/${activeCategory.id}`)
                        }
                      }}
                      className="block w-full break-inside-avoid text-[13px] text-[#46534B] hover:text-[#1F4D3A] hover:underline text-left transition-colors cursor-pointer truncate py-1.5"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#6B7870]">
                  Explora todos los productos disponibles en esta categoría.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}