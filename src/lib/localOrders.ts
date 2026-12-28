import { CartItem } from '../types'

export interface SavedOrder {
  id: string
  createdAt: string
  ownerKey: string
  customerName: string
  customerPhone?: string
  deliveryType: 'delivery' | 'pickup'
  deliveryAddress?: string
  paymentMethod: 'efectivo_cordobas' | 'efectivo_dolares' | 'transferencia'
  notes?: string
  items: CartItem[]
  totalNio: number
  totalUsd: number
  status: 'enviado_whatsapp'
}

export interface LocalProfileDetails {
  name: string
  phone: string
  address: string
}

const ORDERS_KEY = 'carniceria_domingazo_orders_v1'
const PROFILE_PREFIX = 'carniceria_domingazo_profile_v1_'

export function getOwnerKey(userId?: string | null): string {
  return userId || 'guest'
}

export function loadSavedOrders(userId?: string | null): SavedOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as SavedOrder[]
    if (!Array.isArray(parsed)) return []
    const owner = getOwnerKey(userId)
    return parsed.filter((order) => order.ownerKey === owner)
  } catch {
    return []
  }
}

export function saveLocalOrder(order: Omit<SavedOrder, 'id' | 'createdAt' | 'status'>): SavedOrder {
  const newOrder: SavedOrder = {
    ...order,
    id: `PED-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
    status: 'enviado_whatsapp',
  }

  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    const existing = raw ? (JSON.parse(raw) as SavedOrder[]) : []
    const next = [newOrder, ...(Array.isArray(existing) ? existing : [])].slice(0, 50)
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota errors
  }

  return newOrder
}

export function loadProfileDetails(userId?: string | null): LocalProfileDetails {
  try {
    const raw = localStorage.getItem(`${PROFILE_PREFIX}${getOwnerKey(userId)}`)
    if (!raw) return { name: '', phone: '', address: '' }
    const parsed = JSON.parse(raw)
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      phone: typeof parsed?.phone === 'string' ? parsed.phone : '',
      address: typeof parsed?.address === 'string' ? parsed.address : '',
    }
  } catch {
    return { name: '', phone: '', address: '' }
  }
}

export function saveProfileDetails(userId: string | null | undefined, details: LocalProfileDetails): void {
  try {
    localStorage.setItem(`${PROFILE_PREFIX}${getOwnerKey(userId)}`, JSON.stringify(details))
  } catch {
    // Ignore storage quota errors
  }
}
