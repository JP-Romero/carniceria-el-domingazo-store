import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { HeroBanner } from '../components/HeroBanner'
import { CategoryNav } from '../components/CategoryNav'
import { ProductCard } from '../components/ProductCard'
import { FilterSidebar } from '../components/FilterSidebar'
import { useStore } from '../store'
import { filterAndSortProducts } from '../lib/catalog'
import { Search, AlertCircle, RefreshCw, ChevronRight, SlidersHorizontal, X } from 'lucide-react'

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const {
    loading,
    error,
    business,
    categories,
    products,
    currency,
    exchangeRate,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    priceFilter,
    onlyDiscounts,
    searchQuery,
    cart,
    discountCount,
    categoryCounts,
    refresh,
    addToCart,
    updateQuantity,
  } = useStore()

  const [onlyInStock, setOnlyInStock] = useState(true)
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  // Find category by slug or handle 'offers'
  const isOffers = slug === 'offers' || slug === 'ofertas'
  let categoryId = 'all'
  let categoryName = 'Productos'

  if (isOffers) {
    categoryId = 'offers'
    categoryName = 'Ofertas'
  } else {
    const found = categories.find((c) => c.id === slug || c.name.toLowerCase() === slug?.toLowerCase())
    if (found) {
      categoryId = found.id
      categoryName = found.name
    }
  }

  // Sync the global selectedCategory so the category bar highlights the current category
  useEffect(() => {
    setSelectedCategory(categoryId)
    setSelectedBrands([])
    setMaxPrice(null)
  }, [categoryId, setSelectedCategory])

  const categoryBaseProducts = useMemo(() => {
    if (categoryId === 'offers') {
      return products.filter((p) => (p.discount_percentage ?? 0) > 0)
    }
    if (categoryId !== 'all') {
      return products.filter((p) => p.category_id === categoryId)
    }
    return products
  }, [products, categoryId])

  const maxSliderLimit = useMemo(() => {
    const highest = categoryBaseProducts.reduce((max, p) => Math.max(max, p.price_nio || 0), 0)
    return Math.max(500, Math.ceil(highest / 100) * 100, 10000)
  }, [categoryBaseProducts])

  const availableBrands = useMemo(() => {
    const brandSet = new Set<string>()
    categoryBaseProducts.forEach((p) => {
      if (p.brand && p.brand.trim()) {
        brandSet.add(p.brand.trim().toUpperCase())
      }
    })
    return Array.from(brandSet).sort((a, b) => a.localeCompare(b, 'es'))
  }, [categoryBaseProducts])

  const handleToggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    )
  }

  const handleSelectCategory = (id: string) => {
    setSelectedCategory(id)
    if (id === 'all') {
      navigate('/')
    } else {
      navigate(`/categoria/${id}`)
    }
  }

  const filteredProducts = filterAndSortProducts(products, {
    categoryId,
    searchQuery,
    sortBy,
    priceFilter,
    onlyDiscounts,
    onlyInStock,
    maxPrice,
    selectedBrands,
  })

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-14 h-14 border-4 border-[#1F4D3A]/25 border-t-[#1F4D3A] rounded-full animate-spin mx-auto mb-4" />
        <h3 className="text-base font-bold text-[#161B18]">Cargando catálogo de productos...</h3>
        <p className="text-xs text-[#526058] mt-1">Conectando con Carnicería El Domingazo en vivo</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-[#ECF1EA] text-red-600 flex items-center justify-center mx-auto mb-3">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-[#161B18] mb-1">No se pudo cargar la tienda</h3>
        <p className="text-xs text-[#526058] mb-4">{error}</p>
        <button
          type="button"
          onClick={refresh}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F4D3A] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-[#173B2C]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <>
      {/* Promo Hero Carousel & Value Props (shown when not searching) */}
      {!searchQuery && <div className="hidden sm:block"><HeroBanner /></div>}

      {/* Department Categories Nav Bar with current category highlighted */}
      <CategoryNav
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        totalProductsCount={products.length}
        categoryCounts={categoryCounts}
        discountCount={discountCount}
      />

      {/* Catalog Section - La Colonia layout with Filter Sidebar */}
      <section className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav aria-label="Ruta de navegación" className="flex items-center gap-1.5 text-xs text-[#6B7870] mb-3">
          <Link to="/" className="hover:text-[#1F4D3A] transition-colors">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="font-medium text-[#161B18]">{categoryName}</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#161B18] tracking-tight mb-4">
          {categoryName}
        </h1>

        {/* Section Heading */}
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-1 h-5 rounded-full bg-[#1F4D3A]" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#161B18]">Productos</h2>
        </div>

        {/* Two-Column Split: Left Filter Sidebar + Right Products */}
        <div className="flex gap-8 items-start">
          {/* Desktop Left Filter Sidebar */}
          <aside role="complementary" className="hidden lg:block w-52 shrink-0 sticky top-36">
            <FilterSidebar
              sortBy={sortBy}
              onSortChange={setSortBy}
              onlyInStock={onlyInStock}
              onToggleInStock={setOnlyInStock}
              maxPrice={maxPrice}
              maxSliderLimit={maxSliderLimit}
              onMaxPriceChange={setMaxPrice}
              availableBrands={availableBrands}
              selectedBrands={selectedBrands}
              onToggleBrand={handleToggleBrand}
            />
          </aside>

          {/* Right Main Product Column */}
          <div className="flex-1 min-w-0">
            {/* Top Sort & Count Bar */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="text-sm text-[#526058] tabular-nums">
                {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''}
              </p>

              {/* Mobile Filters Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#D5DED2] text-[#161B18] hover:border-[#1F4D3A] cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#1F4D3A]" />
                <span>Filtros</span>
              </button>

              {/* Desktop Quick Sort Pills */}
              <div className="hidden lg:flex items-center gap-2">
                {(
                  [
                    { value: 'price_asc', label: 'Precio ↑' },
                    { value: 'price_desc', label: 'Precio ↓' },
                    { value: 'discount', label: 'Desc. ↓' },
                    { value: 'name_asc', label: 'A–Z' },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.value}
                    type="button"
                    onClick={() => setSortBy(pill.value)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      sortBy === pill.value
                        ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]'
                        : 'bg-white border-gray-200 hover:border-gray-300 text-[#526058]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#D5DED2] p-12 text-center max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-full bg-[#ECF1EA] text-[#6B7870] flex items-center justify-center mx-auto mb-3">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-[#161B18] mb-1">
                  No se encontraron productos
                </h3>
                <p className="text-xs text-[#526058] mb-4">
                  Intenta ajustando los filtros o selecciona otra categoría de la tienda.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    exchangeRate={exchangeRate}
                    cartQuantity={cart.filter(i => i.productId === product.id).reduce((s, i) => s + i.quantity, 0)}
                    onAddToCart={(p, v) => addToCart(p, v)}
                    onUpdateQuantity={(pid, qty, vn) => updateQuantity(pid, qty, vn)}
                    onOpenDetail={(p) => navigate(`/producto/${p.id}`)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#161B18]/40 backdrop-blur-xs"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-[#F6F8F5] shadow-2xl overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[#161B18]">Filtrar productos</span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg bg-white border border-[#D5DED2] text-[#526058] cursor-pointer"
                aria-label="Cerrar filtros"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterSidebar
              sortBy={sortBy}
              onSortChange={setSortBy}
              onlyInStock={onlyInStock}
              onToggleInStock={setOnlyInStock}
              maxPrice={maxPrice}
              maxSliderLimit={maxSliderLimit}
              onMaxPriceChange={setMaxPrice}
              availableBrands={availableBrands}
              selectedBrands={selectedBrands}
              onToggleBrand={handleToggleBrand}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default CategoryPage