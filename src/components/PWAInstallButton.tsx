import React, { useState } from 'react'
import { Download, Share, X } from 'lucide-react'
import { usePWAInstall } from '../hooks/usePWAInstall'

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer'
  onAction?: () => void
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  onAction,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall()
  const [showIOSGuide, setShowIOSGuide] = useState(false)

  if (isInstalled) {
    return null
  }

  const handleInstall = async () => {
    await install()
    onAction?.()
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={handleInstall}
        className={
          variant === 'drawer'
            ? 'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#1F4D3A] hover:bg-[#173B2C] text-white text-sm font-bold transition-colors cursor-pointer'
            : 'hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#1F4D3A]/25 bg-[#ECF1EA] hover:bg-[#DCE6DA] text-[#1F4D3A] text-xs font-bold transition-all cursor-pointer shrink-0'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Instalar app</span>
      </button>
    )
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'drawer'
              ? 'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-[#D5DED2] bg-[#ECF1EA] hover:bg-[#DCE6DA] text-[#1F4D3A] text-sm font-bold transition-colors cursor-pointer'
              : 'hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D5DED2] bg-[#ECF1EA] hover:bg-[#DCE6DA] text-[#1F4D3A] text-xs font-bold transition-all cursor-pointer shrink-0'
          }
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Instalar app</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#161B18]/50 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white border border-[#D5DED2] p-5 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-black text-[#161B18]">
                  Instalar en iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 text-[#6B7870] hover:text-[#161B18] cursor-pointer"
                  aria-label="Cerrar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-sm text-[#46534B]">
                <li className="flex items-start gap-2">
                  <span className="font-black text-[#1F4D3A]">1.</span>
                  <span>
                    Toca el botón <strong className="inline-flex items-center gap-1 text-[#161B18]">Compartir <Share className="w-3.5 h-3.5" /></strong> en la barra de Safari.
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
                    Pulsa <strong className="text-[#161B18]">Agregar</strong> para abrirla como app.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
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

  return null
}
