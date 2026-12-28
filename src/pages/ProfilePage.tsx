import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import {
  User, Phone, MapPin, Truck, Store, FileText, Clock,
  LogOut, ArrowLeft, ShieldCheck, Mail, ShoppingBag, Save, CheckCircle2,
} from 'lucide-react'
import {
  loadSavedOrders,
  loadProfileDetails,
  saveProfileDetails,
  SavedOrder,
} from '../lib/localOrders'

const PAYMENT_LABELS: Record<SavedOrder['paymentMethod'], string> = {
  efectivo_cordobas: 'Efectivo en Córdobas',
  efectivo_dolares: 'Efectivo en Dólares',
  transferencia: 'Transferencia bancaria',
}

const ProfilePage: React.FC = () => {
  const navigate = useNavigate()
  const {
    user,
    business,
    cartCount,
    currency,
    signOut,
  } = useStore()

  const [orders, setOrders] = useState<SavedOrder[]>([])
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null)

  const [isEditing, setIsEditing] = useState(false)
  const [profileName, setProfileName] = useState('')
  const [profilePhone, setProfilePhone] = useState('')
  const [profileAddress, setProfileAddress] = useState('')
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    setOrders(loadSavedOrders(user?.id))
    const saved = loadProfileDetails(user?.id)
    setProfileName(saved.name)
    setProfilePhone(saved.phone)
    setProfileAddress(saved.address)
  }, [user?.id])

  const isNio = currency === 'NIO'
  const primarySymbol = isNio ? 'C$' : '$'

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    saveProfileDetails(user?.id, {
      name: profileName.trim(),
      phone: profilePhone.trim(),
      address: profileAddress.trim(),
    })
    setIsEditing(false)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2500)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const displayName = profileName || user?.email?.split('@')[0] || 'Cliente'

  return (
    <div className="min-h-screen bg-[#F6F8F5]">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#526058] hover:text-[#1F4D3A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al catálogo</span>
          </Link>
          {user && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#46534B] hover:text-red-700 hover:bg-[#ECF1EA] rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar sesión</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Account Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-[#D5DED2] shadow-2xs overflow-hidden">
              <div className="p-6 border-b border-[#E4EBE2] bg-[#ECF1EA]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#D5DED2] text-[#1F4D3A] flex items-center justify-center shrink-0">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-[#161B18] truncate">{displayName}</h2>
                    <p className="text-xs text-[#526058] truncate">
                      {user?.email || 'Pedidos guardados en este dispositivo'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {savedToast && (
                  <div className="p-2.5 rounded-lg bg-[#ECF1EA] border border-[#C2D4C0] text-[#1F4D3A] text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Datos guardados correctamente.</span>
                  </div>
                )}

                {isEditing ? (
                  <form onSubmit={handleSaveProfile} className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-[#2A332D] block mb-1">Nombre</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full px-3 py-2 bg-[#F6F8F5] border border-[#C2CEC0] rounded-lg text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#2A332D] block mb-1">Teléfono</label>
                      <input
                        type="tel"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="Ej. 8888-9999"
                        className="w-full px-3 py-2 bg-[#F6F8F5] border border-[#C2CEC0] rounded-lg text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#2A332D] block mb-1">Dirección frecuente</label>
                      <textarea
                        rows={2}
                        value={profileAddress}
                        onChange={(e) => setProfileAddress(e.target.value)}
                        placeholder="Dirección en Granada"
                        className="w-full px-3 py-2 bg-[#F6F8F5] border border-[#C2CEC0] rounded-lg text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
                      />
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="flex-1 py-2 border border-[#D5DED2] rounded-lg text-xs font-semibold text-[#46534B] hover:bg-[#ECF1EA] cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2 bg-[#1F4D3A] hover:bg-[#173B2C] text-white rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Guardar
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3 py-2 border-b border-[#ECF1EA]">
                      <div className="flex items-center gap-2 text-xs text-[#526058]">
                        <Mail className="w-4 h-4 text-[#4E7A5B]" />
                        <span>Correo</span>
                      </div>
                      <span className="text-xs font-medium text-[#161B18] truncate max-w-[180px]">
                        {user?.email || 'No iniciado'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-2 border-b border-[#ECF1EA]">
                      <div className="flex items-center gap-2 text-xs text-[#526058]">
                        <Phone className="w-4 h-4 text-[#4E7A5B]" />
                        <span>Teléfono</span>
                      </div>
                      <span className="text-xs font-medium text-[#161B18]">
                        {profilePhone || 'Sin registrar'}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 py-2 border-b border-[#ECF1EA]">
                      <div className="flex items-center gap-2 text-xs text-[#526058] shrink-0">
                        <MapPin className="w-4 h-4 text-[#4E7A5B]" />
                        <span>Dirección</span>
                      </div>
                      <span className="text-xs font-medium text-[#161B18] text-right">
                        {profileAddress || 'Sin registrar'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-2">
                      <div className="flex items-center gap-2 text-xs text-[#526058]">
                        <ShoppingBag className="w-4 h-4 text-[#1F4D3A]" />
                        <span>En tu carrito</span>
                      </div>
                      <span className="text-sm font-bold text-[#1F4D3A] tabular-nums">{cartCount}</span>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="w-full py-2.5 bg-[#ECF1EA] hover:bg-[#DCE6DA] text-[#1F4D3A] rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        Editar mis datos
                      </button>
                      {!user && (
                        <Link
                          to="/login"
                          className="w-full py-2.5 border border-[#D5DED2] hover:bg-[#ECF1EA] text-[#161B18] rounded-xl text-xs font-bold flex items-center justify-center transition-colors"
                        >
                          Iniciar sesión con mi cuenta
                        </Link>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#D5DED2] p-6 space-y-3">
              <h3 className="text-xs font-bold text-[#161B18]">Atención al cliente</h3>
              <div className="flex items-center gap-3 text-xs text-[#46534B]">
                <ShieldCheck className="w-4 h-4 text-[#4E7A5B] shrink-0" />
                <div>
                  <div className="font-semibold text-[#161B18]">WhatsApp</div>
                  <div>{business?.whatsapp_phone || '+505 7708-2552'}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#46534B]">
                <Clock className="w-4 h-4 text-[#4E7A5B] shrink-0" />
                <div>
                  <div className="font-semibold text-[#161B18]">Horario</div>
                  <div>{business?.opening_hours || 'Lun - Sáb 8:00 AM - 7:00 PM · Dom 8:00 AM - 12:00 PM'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Saved Orders */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#161B18]">Mi cuenta y pedidos</h1>
              <p className="text-sm text-[#526058] mt-1">
                Los pedidos enviados por WhatsApp se guardan localmente en este navegador.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#D5DED2] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E4EBE2] bg-[#ECF1EA] flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#161B18] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1F4D3A]" />
                  Historial de pedidos
                </h2>
                <span className="text-xs font-semibold text-[#526058] tabular-nums">
                  {orders.length} {orders.length === 1 ? 'pedido' : 'pedidos'}
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="p-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#ECF1EA] text-[#4E7A5B] flex items-center justify-center mx-auto mb-3">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-[#161B18] mb-1">Aún no tienes pedidos guardados</h3>
                  <p className="text-xs text-[#526058] max-w-sm mx-auto mb-5">
                    Cuando envíes un pedido por WhatsApp desde el carrito, aparecerá aquí con el detalle de tus productos y total.
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-[#1F4D3A] hover:bg-[#173B2C] text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Explorar productos
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#ECF1EA]">
                  {orders.map((order) => {
                    const isExpanded = expandedOrderId === order.id
                    const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0)
                    const totalDisplay = isNio ? order.totalNio : order.totalUsd
                    const dateLabel = new Date(order.createdAt).toLocaleDateString('es-NI', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })

                    return (
                      <div key={order.id} className="p-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="font-bold text-[#161B18] tabular-nums">{order.id}</span>
                              <span className="text-[#6B7870]">·</span>
                              <span className="text-xs text-[#526058]">{dateLabel}</span>
                              <span className="text-[#6B7870]">·</span>
                              <span className="text-xs font-semibold text-[#4E7A5B]">Enviado por WhatsApp</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-[#526058]">
                              <span className="inline-flex items-center gap-1">
                                {order.deliveryType === 'delivery' ? (
                                  <Truck className="w-3.5 h-3.5 text-[#4E7A5B]" />
                                ) : (
                                  <Store className="w-3.5 h-3.5 text-[#4E7A5B]" />
                                )}
                                {order.deliveryType === 'delivery' ? 'Envío a domicilio' : 'Retiro en tienda'}
                              </span>
                              <span>·</span>
                              <span className="tabular-nums">{itemCount} {itemCount === 1 ? 'unidad' : 'unidades'}</span>
                              <span>·</span>
                              <span>{PAYMENT_LABELS[order.paymentMethod]}</span>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                            <div className="text-base font-bold text-[#1F4D3A] tabular-nums">
                              {primarySymbol} {totalDisplay.toFixed(2)}
                            </div>
                            <button
                              type="button"
                              onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                              className="text-xs font-semibold text-[#1F4D3A] hover:underline cursor-pointer"
                            >
                              {isExpanded ? 'Ocultar detalle' : 'Ver detalle'}
                            </button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="mt-4 pt-3 border-t border-[#ECF1EA] space-y-2 text-xs text-[#46534B]">
                            {order.deliveryAddress && (
                              <p>
                                <strong className="text-[#161B18]">Dirección:</strong> {order.deliveryAddress}
                              </p>
                            )}
                            {order.notes && (
                              <p>
                                <strong className="text-[#161B18]">Notas:</strong> {order.notes}
                              </p>
                            )}
                            <ul className="space-y-1 pt-1">
                              {order.items.map((item) => (
                                <li key={item.id} className="flex justify-between gap-2">
                                  <span>
                                    {item.quantity} {item.unit || 'ud'} × {item.name}
                                    {item.selectedVariantName ? ` (${item.selectedVariantName})` : ''}
                                  </span>
                                  <span className="font-semibold text-[#161B18] tabular-nums">
                                    C$ {(item.priceNio * item.quantity).toFixed(2)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage