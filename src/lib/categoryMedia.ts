import {
  Beef,
  Carrot,
  Milk,
  Coffee,
  Fish,
  Snowflake,
  Sparkles,
  ShoppingBasket,
  Croissant,
  Cookie,
  PawPrint,
  HeartPulse,
  Droplets,
  ShoppingCart,
  UtensilsCrossed,
  Tag,
} from 'lucide-react'

import carnesImg from '../assets/images/cat_carnes_embutidos_1798434594448.jpg'
import frutasVerdurasImg from '../assets/images/cat_frutas_verduras_1798434594810.jpg'
import abarrotesImg from '../assets/images/cat_abarrotes_granos_1798434594893.jpg'
import lacteosImg from '../assets/images/cat_lacteos_huevos_1798434594842.jpg'
import bebidasImg from '../assets/images/cat_bebidas_refrescos_1798434595074.jpg'
import panaderiaImg from '../assets/images/cat_panaderia_reposteria_1798434595099.jpg'

export function getCategoryImage(name: string): string | undefined {
  const lower = name.toLowerCase()
  if (
    lower.includes('carne') ||
    lower.includes('res') ||
    lower.includes('cerdo') ||
    lower.includes('pollo') ||
    lower.includes('ave') ||
    lower.includes('embutido') ||
    lower.includes('chorizo')
  ) {
    return carnesImg
  }
  if (
    lower.includes('fruta') ||
    lower.includes('verdura') ||
    lower.includes('vegetal') ||
    lower.includes('hierba')
  ) {
    return frutasVerdurasImg
  }
  if (
    lower.includes('lacte') ||
    lower.includes('lácte') ||
    lower.includes('queso') ||
    lower.includes('huevo') ||
    lower.includes('leche')
  ) {
    return lacteosImg
  }
  if (
    lower.includes('bebida') ||
    lower.includes('refresc') ||
    lower.includes('gaseos') ||
    lower.includes('jugo')
  ) {
    return bebidasImg
  }
  if (
    lower.includes('pan') ||
    lower.includes('repost') ||
    lower.includes('snack') ||
    lower.includes('dulc')
  ) {
    return panaderiaImg
  }
  if (
    lower.includes('abarrote') ||
    lower.includes('grano') ||
    lower.includes('despensa') ||
    lower.includes('enlatad') ||
    lower.includes('condiment') ||
    lower.includes('harina') ||
    lower.includes('culinari')
  ) {
    return abarrotesImg
  }
  return undefined
}

export function getCategoryIcon(name: string) {
  const lower = name.toLowerCase()
  if (lower.includes('oferta')) return Tag
  if (
    lower.includes('carne') ||
    lower.includes('res') ||
    lower.includes('cerdo') ||
    lower.includes('pollo') ||
    lower.includes('ave') ||
    lower.includes('embutido') ||
    lower.includes('chorizo')
  ) {
    return Beef
  }
  if (
    lower.includes('fruta') ||
    lower.includes('verdura') ||
    lower.includes('vegetal') ||
    lower.includes('hierba')
  ) {
    return Carrot
  }
  if (
    lower.includes('lacte') ||
    lower.includes('lácte') ||
    lower.includes('queso') ||
    lower.includes('huevo') ||
    lower.includes('leche')
  ) {
    return Milk
  }
  if (
    lower.includes('bebida') ||
    lower.includes('refresc') ||
    lower.includes('gaseos') ||
    lower.includes('cafe') ||
    lower.includes('jugo')
  ) {
    return Coffee
  }
  if (lower.includes('pescado') || lower.includes('marisco')) return Fish
  if (lower.includes('congel') || lower.includes('helado')) return Snowflake
  if (lower.includes('pan') || lower.includes('repost')) return Croissant
  if (lower.includes('snack') || lower.includes('dulc')) return Cookie
  if (lower.includes('mascota')) return PawPrint
  if (lower.includes('higiene') || lower.includes('personal')) return Droplets
  if (lower.includes('limpieza') || lower.includes('aseo') || lower.includes('hogar')) return Sparkles
  if (lower.includes('culinari') || lower.includes('enlatad') || lower.includes('condiment')) return UtensilsCrossed
  if (lower.includes('medicament') || lower.includes('salud')) return HeartPulse
  if (lower.includes('abarrote') || lower.includes('grano') || lower.includes('despensa') || lower.includes('harina')) {
    return ShoppingBasket
  }
  return ShoppingCart
}
