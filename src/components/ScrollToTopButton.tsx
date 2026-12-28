import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

interface ScrollToTopButtonProps {
  hasFloatingCartBar?: boolean
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  hasFloatingCartBar = false,
}) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      className={`fixed right-4 sm:right-6 z-40 w-11 h-11 rounded-full bg-[#1F4D3A] hover:bg-[#173B2C] text-white shadow-lg border border-white/20 flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
        hasFloatingCartBar ? 'bottom-[136px] sm:bottom-6' : 'bottom-[76px] sm:bottom-6'
      } ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
