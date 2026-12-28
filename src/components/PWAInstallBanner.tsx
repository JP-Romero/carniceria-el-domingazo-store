import React, { useEffect, useState } from 'react'
import { Download, Share, MoreVertical, Smartphone, X } from 'lucide-react'
import { usePWAInstall } from '../hooks/usePWAInstall'

interface PWAInstallBannerProps {
  logoUrl?: string | null
  hasFloatingCartBar?: boolean
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  logoUrl,
  hasFloatingCartBar = false,
}) => {
  const {
    isInstallable,
    isInstalled,
    isBannerDismissed,
    isIOS,
    isAndroid,
    install,
    dismissBanner,
  } = usePWAInstall()

  const [readyToShow, setReadyToShow] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  )

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    if (isInstalled || isBannerDismissed) {
      setReadyToShow(false)
      return
    }
    const timer = window.setTimeout(() => {
      setReadyToShow(true)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [isInstalled, isBannerDismissed])

  // Never show when already installed, dismissed, offline (avoid toast overlap), or before gentle delay
  if (isInstalled || isBannerDismissed || !readyToShow || !isOnline) {
    return null
  }

  const handlePrimaryAction = async () => {
    if (isInstallable) {
      await install()
    } else {
      setShowGuide(true)
    }
  }

  return (
    <>
      <aside
        role="dialog"
        aria-label="Instalar aplicación Carnicería El Domingazo"
        className={`fixed z-40 inset-x-3 sm:right-auto sm:left-6 sm:w-[390px] transition-all duration-300 ${
          hasFloatingCartBar ? 'bottom-[136px] sm:bottom-6' : 'bottom-[76px] sm:bottom-6'
        }`}
      >
        <div className="bg-white rounded-2xl border border-[#D5DED2] shadow-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#1F4D3A] via-[#4E7A5B] to-[#1F4D3A]" />
          <div className="p-3.5 sm:p-4">
            <div className="flex items-start gap-3">
              <img
                src={logoUrl || '/logo-domingazo.jpg'}
                alt="Carnicería El Domingazo"
                className="w-12 h-12 rounded-full border-2 border-[#1F4D3A] object-cover shadow-xs shrink-0 bg-white"
              />
              <div className="flex-1 min-w-0 pr-5">
                <h3 className="text-sm font-black text-[#161B18] leading-snug">
                  ¡Instala Carnicería El Domingazo en tu dispositivo!
                </h3>
                <p className="text-xs text-[#526058] mt-0.5 leading-relaxed">
                  Abre la tienda en un toque, pide más rápido por WhatsApp y navega incluso sin conexión.
                </p>
              </div>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Cerrar aviso de instalación"
                className="p-1 -m-1 text-[#6B7870] hover:text-[#161B18] rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1F4D3A] hover:bg-[#173B2C] active:scale-[0.98] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer"
              >
                {isInstallable ? (
                  <>
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Instalar app</span>
                  </>
                ) : (
                  <>
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>Cómo instalar</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={dismissBanner}
                className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#526058] hover:text-[#161B18] hover:bg-[#ECF1EA] transition-colors cursor-pointer shrink-0"
              >
                Ahora no
              </button>
            </div>
          </div>
        </div>
      </aside>

      {showGuide && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#161B18]/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white border border-[#D5DED2] p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={logoUrl || '/logo-domingazo.jpg'}
                  alt="Logo"
                  className="w-10 h-10 rounded-full border-2 border-[#1F4D3A] object-cover"
                />
                <div>
                  <h3 className="text-base font-black text-[#161B18] leading-tight">
                    {isIOS ? 'Instalar en iPhone / iPad' : 'Instalar El Domingazo'}
                  </h3>
                  <p className="text-[11px] text-[#526058]">
                    {isIOS ? 'Desde Safari' : isAndroid ? 'Desde Chrome u otro navegador' : 'Desde tu navegador'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1 text-[#6B7870] hover:text-[#161B18] cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#46534B]">
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">1.</span>
                  <span>
                    Toca <strong className="inline-flex items-center gap-1 text-[#161B18]">Compartir <Share className="w-3.5 h-3.5" /></strong> en la barra de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">2.</span>
                  <span>
                    Desliza y elige <strong className="text-[#161B18]">Agregar a pantalla de inicio</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">3.</span>
                  <span>
                    Pulsa <strong className="text-[#161B18]">Agregar</strong> para usarla como aplicación.
                  </span>
                </li>
              </ol>
            ) : isAndroid ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#46534B]">
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">1.</span>
                  <span>
                    Toca el menú <strong className="inline-flex items-center gap-0.5 text-[#161B18]">(<MoreVertical className="w-3.5 h-3.5" />)</strong> en la esquina superior derecha.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">2.</span>
                  <span>
                    Selecciona <strong className="text-[#161B18]">Instalar aplicación</strong> o <strong className="text-[#161B18]">Agregar a pantalla de inicio</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">3.</span>
                  <span>
                    Confirma pulsando <strong className="text-[#161B18]">Instalar</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-[#46534B]">
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">1.</span>
                  <span>
                    Haz clic en el icono de instalación <strong className="inline-flex items-center gap-1 text-[#161B18]"><Download className="w-3.5 h-3.5" /></strong> al final de la barra de direcciones (Chrome/Edge).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">2.</span>
                  <span>
                    Confirma en <strong className="text-[#161B18]">Instalar</strong> para abrirla en su propia ventana.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl bg-[#1F4D3A] hover:bg-[#173B2C] py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  )
}
