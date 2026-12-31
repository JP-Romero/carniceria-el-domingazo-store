import React, { useState, useRef, useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Search, ShoppingBag, Phone, MapPin, X, User, Clock,
  Mail, Settings, LogIn, Home, ChevronDown, ChevronLeft, ChevronRight, LogOut, Package, Menu,
} from 'lucide-react'
import { BusinessInfo, Category } from '../types'
import { PWAInstallButton } from './PWAInstallButton'
import { useStore } from '../store'
import { getCategorySubcategories } from '../lib/categoryMedia'

interface NavbarProps {
  business: BusinessInfo | null
  categories?: Category[]
  user: { id: string; email: string } | null
  searchQuery: string
  setSearchQuery: (query: string) => void
  currency: 'NIO' | 'USD'
  setCurrency: (c: 'NIO' | 'USD') => void
  cartCount: number
  cartTotalNio: number
  cartTotalUsd: number
  onOpenCart: () => void
  isMenuOpen: boolean
  onCloseMenu: () => void
  onOpenAdmin?: () => void
  onSignOut?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  business,
  categories = [],
  user,
  searchQuery,
  setSearchQuery,
  currency,
  setCurrency,
  cartCount,
  cartTotalNio,
  cartTotalUsd,
  onOpenCart,
  isMenuOpen,
  onCloseMenu,
  onOpenAdmin,
  onSignOut,
}) => {
  const [searchFocused, setSearchFocused] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileCatDrawerOpen, setMobileCatDrawerOpen] = useState(false)
  const [selectedMobileCategory, setSelectedMobileCategory] = useState<Category | null>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { products, categoryCounts, discountCount } = useStore()

  const visibleCategories = useMemo(
    () => categories.filter((cat) => (categoryCounts[cat.id] || 0) > 0),
    [categories, categoryCounts],
  )

  const mobileSubItems = useMemo(() => {
    if (!selectedMobileCategory) return []
    const catProducts = products.filter((p) => p.category_id === selectedMobileCategory.id)
    return getCategorySubcategories(selectedMobileCategory.name, catProducts)
  }, [selectedMobileCategory, products])

  useEffect(() => {
    if (!mobileCatDrawerOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileCatDrawerOpen])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const whatsappPhone = (business?.whatsapp_phone || '+50577082552').replace(/[^0-9]/g, '')

  return (
    <>
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* ═══════════════ LEVEL 1: Top Info Bar ═══════════════ */}
      <div className="bg-[#1F4D3A] text-white">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex items-center justify-between h-8 text-[11px] sm:text-xs">
            {/* Left: Location & Hours */}
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#DCE6DA] shrink-0" />
                <span className="hidden sm:inline">De la Alcaldia 2c al Sur, Granada</span>
                <span className="sm:hidden">Granada, NI</span>
              </span>
              <span className="hidden md:flex items-center gap-1.5 text-white/80">
                <Clock className="w-3 h-3 text-[#DCE6DA] shrink-0" />
                Lun - Dom: 6:00 AM - 8:00 PM
              </span>
            </div>

            {/* Right: Phone, Email, Social */}
            <div className="flex items-center gap-4">
              <a
                href={`https://wa.me/${whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#DCE6DA] transition-colors"
              >
                <Phone className="w-3 h-3 text-[#B9D8B8] shrink-0" />
                <span className="hidden sm:inline">{business?.whatsapp_phone || '+505 7708-2552'}</span>
              </a>
              <a
                href={`mailto:${business?.email || 'info@domingazo.com'}`}
                className="hidden lg:flex items-center gap-1.5 hover:text-[#DCE6DA] transition-colors"
              >
                <Mail className="w-3 h-3 text-[#DCE6DA] shrink-0" />
                <span>{business?.email || 'info@domingazo.com'}</span>
              </a>
              <div className="hidden lg:flex items-center gap-2.5">
                <a href="#" className="hover:text-[#DCE6DA] transition-colors text-xs font-bold" aria-label="Facebook">
                  f
                </a>
                <a href="#" className="hover:text-[#DCE6DA] transition-colors text-xs font-bold" aria-label="Instagram">
                  ig
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════ LEVEL 2: Main Header ═══════════════ */}
      <div className="border-b border-[#D5DED2]">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex items-center justify-between gap-4 py-3 sm:py-4">

            {/* Logo (floating emblem & larger wordmark) */}
            <Link to="/" className="flex items-center gap-3 sm:gap-3.5 shrink-0 group">
              <div className="relative w-14 h-11 sm:w-[78px] sm:h-12 shrink-0">
                <img
                  src={business?.logo_url || '/logo-domingazo.jpg'}
                  alt={business?.name || 'Carniceria El Domingazo'}
                  className="absolute left-0 -top-1 sm:-top-2 w-14 h-14 sm:w-[78px] sm:h-[78px] rounded-full border-[3px] border-[#1F4D3A] ring-4 ring-white object-cover shadow-xl bg-white z-50 transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <div className="hidden xs:block sm:block">
                <h1 className="text-lg sm:text-2xl font-black tracking-tight text-[#161B18] leading-none">
                  EL <span className="text-[#1F4D3A]">DOMINGAZO</span>
                </h1>
                <p className="text-[10px] sm:text-[11px] text-[#526058] font-semibold tracking-widest uppercase mt-0.5">
                  Carniceria & Supermercado
                </p>
              </div>
            </Link>

            {/* Search Bar - Center, Large (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8" ref={searchRef}>
              <div className="relative w-full">
                <div className={`relative flex items-center transition-all ${
                  searchFocused ? 'ring-2 ring-[#1F4D3A]/20 border-[#1F4D3A]' : 'border-[#C2CEC0]'
                } bg-[#ECF1EA] rounded-full border`}>
                  <Search className="w-4 h-4 text-[#6B7870] absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Buscar productos, marcas y mas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    className="w-full pl-11 pr-24 py-2.5 bg-transparent text-sm text-[#161B18] placeholder-slate-400 focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 text-[#6B7870] hover:text-[#46534B] p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="absolute right-2 bg-[#1F4D3A] hover:bg-[#173B2C] text-white text-xs font-bold px-4 py-1.5 rounded-full transition-colors cursor-pointer"
                    >
                      Buscar
                    </button>
                  )}
                </div>
                {/* Search Suggestions Dropdown */}
                {searchFocused && searchQuery.length > 1 && (
                  <div className="absolute top-full mt-1.5 w-full bg-white rounded-xl shadow-xl border border-[#D5DED2] overflow-hidden z-50">
                    <div className="px-4 py-2.5 border-b border-[#E4EBE2]">
                      <span className="text-[11px] text-[#6B7870] font-medium">Sugerencias de busqueda</span>
                    </div>
                    <div className="py-1">
                      {['Carne de res', 'Pollo fresco', 'Cerdo', 'Chorizo', 'Queso', 'Verduras'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setSearchQuery(s)
                            setSearchFocused(false)
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#ECF1EA] text-left transition-colors cursor-pointer"
                        >
                          <Search className="w-3.5 h-3.5 text-[#6B7870] shrink-0" />
                          <span className="text-sm text-[#2A332D]">{s}</span>
                        </button>
                      ))}
                    </div>
                    <div className="px-4 py-2 bg-[#ECF1EA] border-t border-[#E4EBE2]">
                      <span className="text-[10px] text-[#6B7870]">Presiona Enter para buscar</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 ml-auto">
              {/* Install PWA Button (desktop/tablet) */}
              <PWAInstallButton variant="header" />

              {/* Currency Toggle */}
              <div className="hidden sm:flex items-center bg-[#ECF1EA] p-0.5 rounded-lg border border-[#D5DED2]">
                <button
                  type="button"
                  onClick={() => setCurrency('NIO')}
                  className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
                    currency === 'NIO'
                      ? 'bg-[#1F4D3A] text-white shadow-xs'
                      : 'text-[#526058] hover:text-[#161B18]'
                  }`}
                >
                  C$
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
                    currency === 'USD'
                      ? 'bg-[#1F4D3A] text-white shadow-xs'
                      : 'text-[#526058] hover:text-[#161B18]'
                  }`}
                >
                  $
                </button>
              </div>

              {/* User Menu / Login (Desktop) */}
              {user ? (
                <div ref={userMenuRef} className="relative inline-block">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setUserMenuOpen(!userMenuOpen)
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#ECF1EA] border border-[#D5DED2] text-[#2A332D] hover:text-[#161B18] transition-all"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-xs font-medium hidden xl:inline">{user.email?.split('@')[0]}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#6B7870]" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-[#E4EBE2] p-1.5 z-50">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false)
                          navigate('/profile')
                        }}
                        className="w-full flex items-center gap-2 py-2 px-3 text-sm font-medium text-[#2A332D] hover:bg-[#ECF1EA] rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4 text-[#1F4D3A]" />
                        Mi perfil
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false)
                          navigate('/carrito')
                        }}
                        className="w-full flex items-center gap-2 py-2 px-3 text-sm font-medium text-[#2A332D] hover:bg-[#ECF1EA] rounded-lg transition-colors"
                      >
                        <Package className="w-4 h-4 text-[#1F4D3A]" />
                        Mi carrito
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false)
                          if (onSignOut) {
                            onSignOut()
                          } else {
                            navigate('/login')
                          }
                        }}
                        className="w-full flex items-center gap-2 py-2 px-3 text-sm font-medium text-red-600 hover:bg-[#ECF1EA] rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Cerrar sesión
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-[#2A332D] hover:text-[#1F4D3A] hover:bg-[#ECF1EA] rounded-lg text-xs font-semibold transition-all"
                >
                  <User className="w-4 h-4" />
                  <span>Ingresar</span>
                </button>
              )}

              {/* Admin Button */}
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D5DED2] bg-[#ECF1EA] hover:bg-[#ECF1EA] text-[#2A332D] text-xs font-bold transition-all"
                  title="Panel de administracion"
                >
                  <Settings className="w-3.5 h-3.5 text-[#1F4D3A]" />
                </button>
              )}

              {/* Divider */}
              <div className="hidden sm:block w-px h-7 bg-[#DCE6DA]" />

              {/* Cart Button - Compact with total */}
              <button
                type="button"
                onClick={onOpenCart}
                className="relative flex items-center gap-2 bg-[#1F4D3A] hover:bg-[#173B2C] active:scale-95 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold shadow-sm transition-all cursor-pointer"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 text-[#DCE6DA]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#DCE6DA] text-[#1F4D3A] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-sm border border-white">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </div>
                <div className="text-left hidden sm:block">
                  <span className="block text-[9px] text-white/70 font-medium leading-none">Mi Carrito</span>
                  <span className="text-xs font-black leading-none block mt-0.5">
                    {currency === 'NIO'
                      ? `C$ ${cartTotalNio.toLocaleString('es-NI', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                      : `$ ${cartTotalUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </span>
                </div>
                {cartCount === 0 && (
                  <div className="text-left hidden sm:block">
                    <span className="block text-[9px] text-white/70 font-medium leading-none">Mi Carrito</span>
                    <span className="text-xs font-bold leading-none block mt-0.5 text-white/90">C$ 0.00</span>
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden pt-3 pb-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B7870] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar carne, pollo, embutidos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-[#ECF1EA] border border-[#D5DED2] rounded-full text-sm text-[#161B18] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7870] hover:text-[#46534B] p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════ Menu & Categories Drawer (PC & Mobile) ═══════════════ */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-[#161B18]/50 backdrop-blur-xs" onClick={onCloseMenu} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl overflow-y-auto">
            <div className="p-4 border-b border-[#E4EBE2]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={business?.logo_url || '/logo-domingazo.jpg'}
                    alt="Logo"
                    className="w-10 h-10 rounded-full border-2 border-[#1F4D3A] object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-black text-[#161B18]">EL DOMINGAZO</h3>
                    <p className="text-[9px] text-[#526058] uppercase tracking-widest">Carniceria & Supermercado</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCloseMenu}
                  className="p-1.5 text-[#6B7870] hover:text-[#2A332D]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-3 space-y-1">
              <button
                onClick={() => {
                  navigate('/')
                  onCloseMenu()
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] text-sm font-medium transition-colors"
              >
                <Home className="w-4 h-4 text-[#1F4D3A]" />
                Inicio / Catálogo
              </button>
              <button
                onClick={() => {
                  navigate('/carrito')
                  onCloseMenu()
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] text-sm font-medium transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-[#1F4D3A]" />
                Mi Carrito
              </button>
              {user ? (
                <button
                  onClick={() => {
                    navigate('/profile')
                    onCloseMenu()
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] text-sm font-medium transition-colors"
                >
                  <User className="w-4 h-4 text-[#1F4D3A]" />
                  Mi Perfil
                </button>
              ) : (
                <button
                  onClick={() => {
                    navigate('/login')
                    onCloseMenu()
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] text-sm font-medium transition-colors"
                >
                  <LogIn className="w-4 h-4 text-[#1F4D3A]" />
                  Ingresar / Mi cuenta
                </button>
              )}
              {onOpenAdmin && (
                <button
                  onClick={() => {
                    onOpenAdmin()
                    onCloseMenu()
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] text-sm font-medium transition-colors"
                >
                  <Settings className="w-4 h-4 text-[#1F4D3A]" />
                  Administrar tienda
                </button>
              )}
              <div className="pt-1">
                <PWAInstallButton variant="drawer" onAction={onCloseMenu} />
              </div>
            </div>

            {categories.length > 0 && (
              <div className="p-3 border-t border-[#E4EBE2]">
                <div className="flex items-center justify-between px-3 mb-2">
                  <p className="text-[11px] text-[#526058] uppercase tracking-wider font-bold">Categorías</p>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/categorias')
                      onCloseMenu()
                    }}
                    className="text-[11px] font-bold text-[#1F4D3A] hover:underline cursor-pointer"
                  >
                    Ver todas
                  </button>
                </div>
                <div className="space-y-0.5 max-h-60 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        navigate(`/categoria/${cat.id}`)
                        onCloseMenu()
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECF1EA] text-[#2A332D] hover:text-[#1F4D3A] text-xs font-medium transition-colors cursor-pointer"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3 border-t border-[#E4EBE2] mt-2">
              <p className="px-3 text-[10px] text-[#6B7870] uppercase tracking-wider font-bold mb-2">Contacto</p>
              <a href={`https://wa.me/${whatsappPhone}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-3 py-2 text-xs text-[#46534B] hover:text-[#1F4D3A] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#1F4D3A]" />
                {business?.whatsapp_phone || '+505 7708-2552'}
              </a>
              <div className="flex items-center gap-2.5 px-3 py-2 text-xs text-[#46534B]">
                <MapPin className="w-3.5 h-3.5 text-[#1F4D3A]" />
                Granada, Nicaragua
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2 text-xs text-[#46534B]">
                <Clock className="w-3.5 h-3.5 text-sky-500" />
                Lun - Dom: 6:00 AM - 8:00 PM
              </div>
            </div>

            {/* Mobile Currency */}
            <div className="p-3 border-t border-[#E4EBE2]">
              <p className="px-3 text-[10px] text-[#6B7870] uppercase tracking-wider font-bold mb-2">Moneda</p>
              <div className="flex items-center gap-2 px-3">
                <button
                  type="button"
                  onClick={() => setCurrency('NIO')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                    currency === 'NIO'
                      ? 'bg-[#1F4D3A] text-white'
                      : 'bg-[#ECF1EA] text-[#46534B]'
                  }`}
                >
                  C$ Cordobas
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                    currency === 'USD'
                      ? 'bg-[#1F4D3A] text-white'
                      : 'bg-[#ECF1EA] text-[#46534B]'
                  }`}
                >
                  $ Dolares
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D5DED2] shadow-lg">
        <div className="flex items-center justify-around py-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`flex flex-col items-center justify-center gap-1 p-1 transition-colors cursor-pointer ${
              location.pathname === '/' ? 'text-[#1F4D3A]' : 'text-[#46534B] hover:text-[#1F4D3A]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium">Inicio</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (location.pathname !== '/') navigate('/')
              setTimeout(() => {
                document.querySelector<HTMLInputElement>('input[type="text"]')?.focus()
              }, 100)
            }}
            className="flex flex-col items-center justify-center gap-1 p-1 text-[#46534B] hover:text-[#1F4D3A] transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px] font-medium">Buscar</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex flex-col items-center justify-center gap-1 p-1 text-[#46534B] hover:text-[#1F4D3A] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#1F4D3A] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
            <span className="text-[10px] font-medium">Carrito</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(user ? '/profile' : '/login')}
            className={`flex flex-col items-center justify-center gap-1 p-1 transition-colors cursor-pointer ${
              location.pathname === '/profile' || location.pathname === '/login'
                ? 'text-[#1F4D3A]'
                : 'text-[#46534B] hover:text-[#1F4D3A]'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-medium">{user ? 'Perfil' : 'Ingresar'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedMobileCategory(null)
              setMobileCatDrawerOpen(true)
            }}
            className={`flex flex-col items-center justify-center gap-1 p-1 transition-colors cursor-pointer ${
              mobileCatDrawerOpen || location.pathname.startsWith('/categoria')
                ? 'text-[#1F4D3A]'
                : 'text-[#46534B] hover:text-[#1F4D3A]'
            }`}
          >
            <Menu className="w-5 h-5" />
            <span className="text-[10px] font-medium">Categorías</span>
          </button>
        </div>
      </nav>

      {/* Mobile Categories Slide-Over Drawer (La Colonia style) */}
      {mobileCatDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-[#161B18]/40"
            onClick={() => setMobileCatDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Categorías"
            className="fixed inset-y-0 left-0 w-[84vw] max-w-[340px] bg-white shadow-2xl flex flex-col"
          >
            {/* Drawer Header */}
            <div className="px-4 py-3.5 border-b border-[#E4EBE2] flex items-center justify-between shrink-0">
              {selectedMobileCategory ? (
                <button
                  type="button"
                  onClick={() => setSelectedMobileCategory(null)}
                  className="inline-flex items-center gap-1.5 text-base font-bold text-[#161B18] hover:text-[#1F4D3A] cursor-pointer truncate pr-2"
                >
                  <ChevronLeft className="w-5 h-5 shrink-0" />
                  <span className="truncate">{selectedMobileCategory.name}</span>
                </button>
              ) : (
                <span className="text-base font-bold text-[#161B18]">Categorías</span>
              )}
              <button
                type="button"
                onClick={() => setMobileCatDrawerOpen(false)}
                className="p-1 text-[#526058] hover:text-[#161B18] cursor-pointer"
                aria-label="Cerrar categorías"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain divide-y divide-[#F0F4EF]">
              {!selectedMobileCategory ? (
                <>
                  {discountCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setMobileCatDrawerOpen(false)
                        navigate('/categoria/offers')
                      }}
                      className="w-full flex items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-[#161B18] hover:bg-[#F6F8F5] transition-colors cursor-pointer"
                    >
                      <span>Ofertas</span>
                    </button>
                  )}
                  {visibleCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedMobileCategory(cat)}
                      className="w-full flex items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-[#161B18] hover:bg-[#F6F8F5] transition-colors cursor-pointer"
                    >
                      <span className="truncate pr-2">{cat.name}</span>
                      <ChevronRight className="w-4 h-4 text-[#6B7870] shrink-0" />
                    </button>
                  ))}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setMobileCatDrawerOpen(false)
                      navigate(`/categoria/${selectedMobileCategory.id}`)
                    }}
                    className="w-full px-4 py-3.5 text-left text-sm font-bold text-[#1F4D3A] hover:bg-[#F6F8F5] transition-colors cursor-pointer"
                  >
                    Ver todo en {selectedMobileCategory.name}
                  </button>
                  {mobileSubItems.map((item, idx) => (
                    <button
                      key={`${item.label}-${idx}`}
                      type="button"
                      onClick={() => {
                        setMobileCatDrawerOpen(false)
                        if (item.productId) {
                          setSearchQuery('')
                          navigate(`/producto/${item.productId}`)
                        } else {
                          setSearchQuery(item.searchTerm || '')
                          navigate(`/categoria/${selectedMobileCategory.id}`)
                        }
                      }}
                      className="w-full px-4 py-3 text-left text-sm text-[#2A332D] hover:bg-[#F6F8F5] transition-colors cursor-pointer truncate"
                    >
                      {item.label}
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
