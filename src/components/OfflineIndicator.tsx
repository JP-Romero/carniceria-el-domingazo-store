import React, { useEffect, useState } from 'react'
import { WifiOff } from 'lucide-react'

export const OfflineIndicator: React.FC = () => {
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

  if (isOnline) return null

  return (
    <div
      role="status"
      className="fixed bottom-[76px] sm:bottom-6 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#161B18] border border-[#4E7A5B]/40 px-3.5 py-2 text-xs font-semibold text-white shadow-xl"
    >
      <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
      <span>Sin conexión — usando datos guardados</span>
    </div>
  )
}
