import React from 'react'
import { MapPin, Phone, Clock, ShieldCheck, Settings } from 'lucide-react'
import { BusinessInfo } from '../types'
import { Link } from 'react-router-dom'

interface FooterProps {
  business: BusinessInfo | null
  onOpenAdmin?: () => void
}

export const Footer: React.FC<FooterProps> = ({ business, onOpenAdmin }) => {
  const currentYear = new Date().getFullYear()
  const whatsappNumber = (business?.whatsapp_phone || '+50577082552').replace(/[^0-9]/g, '')

  return (
    <footer className="bg-[#161B18] text-[#DCE6DA] mt-14 border-t border-[#2B3730]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={business?.logo_url || '/logo-domingazo.jpg'}
                alt="Carnicería El Domingazo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full border-2 border-[#4E7A5B] object-cover bg-white"
              />
              <div>
                <h3 className="text-lg font-bold text-white leading-none">
                  Carnicería El Domingazo
                </h3>
                <p className="text-xs text-[#A8B9AE] mt-1">
                  Carnes, abarrotes y vegetales · Granada, Nicaragua
                </p>
              </div>
            </div>
            <p className="text-sm text-[#B8C6BC] leading-relaxed max-w-md mb-4">
              Tu mercado de confianza en Granada. Cortes frescos de res, cerdo y pollo junto con abarrotes y verduras seleccionados, con entrega a domicilio y atención cercana.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#B9D8B8] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#4E7A5B]" />
              <span>Frescura y atención de barrio en cada pedido</span>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Tienda</h4>
            <ul className="space-y-2 text-sm text-[#B8C6BC]">
              <li><Link to="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link to="/categoria/offers" className="hover:text-white transition-colors">Ofertas</Link></li>
              <li><Link to="/carrito" className="hover:text-white transition-colors">Mi carrito</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Mi cuenta</Link></li>
              {onOpenAdmin && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#4E7A5B]" />
                    Administrar tienda
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Contacto</h4>
            <ul className="space-y-2.5 text-sm text-[#B8C6BC]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#4E7A5B] shrink-0 mt-0.5" />
                <span>{business?.address || 'Barrio Domingazo, Granada, Nicaragua'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#4E7A5B] shrink-0" />
                <span>{business?.opening_hours || 'Lun - Sáb 8:00 AM - 7:00 PM · Dom 8:00 AM - 12:00 PM'}</span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#B9D8B8] hover:text-white transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#4E7A5B]" />
                  <span>{business?.whatsapp_phone || '+505 7708-2552'}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#2B3730] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9AA89F]">
          <span>© {currentYear} Carnicería El Domingazo. Granada, Nicaragua.</span>
          <span>Pagos en efectivo (C$ / USD) o transferencia bancaria</span>
        </div>
      </div>
    </footer>
  )
}