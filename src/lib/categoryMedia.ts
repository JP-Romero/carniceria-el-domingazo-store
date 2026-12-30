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

import { Product } from '../types'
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

export interface CategorySubItem {
  label: string
  searchTerm?: string
  productId?: string
}

interface SubcategoryRule {
  label: string
  keywords: string[]
}

const SUBCATEGORY_RULES_BY_CATEGORY: Array<{
  categoryKeywords: string[]
  items: SubcategoryRule[]
}> = [
  {
    categoryKeywords: ['abarrote', 'grano', 'despensa', 'culinari', 'enlatad', 'harina'],
    items: [
      { label: 'Aceite', keywords: ['aceite'] },
      { label: 'Aceitunas y Alcaparras', keywords: ['aceituna', 'alcaparra'] },
      { label: 'Arroz y Granos', keywords: ['arroz', 'grano', 'maiz', 'maíz'] },
      { label: 'Avena y Cereales', keywords: ['avena', 'cereal'] },
      { label: 'Azúcar, Sal y Sustitutos', keywords: ['azucar', 'azúcar', 'sal', 'dulce'] },
      { label: 'Baterías', keywords: ['bateria', 'batería', 'pila'] },
      { label: 'Café y Té', keywords: ['cafe', 'café', 'te ', 'té '] },
      { label: 'Carbón', keywords: ['carbon', 'carbón'] },
      { label: 'Chocolates y Confites', keywords: ['chocolate', 'confite', 'caramelo'] },
      { label: 'Enlatados', keywords: ['enlatad', 'lata', 'atun', 'atún', 'sardina'] },
      { label: 'Especias y Condimentos', keywords: ['especia', 'condimento', 'pimienta', 'comino', 'sazon', 'sazón', 'ajo'] },
      { label: 'Frijoles', keywords: ['frijol'] },
      { label: 'Galletas', keywords: ['galleta'] },
      { label: 'Gelatina', keywords: ['gelatina'] },
      { label: 'Harinas y Mezclas', keywords: ['harina', 'maseca', 'mezcla'] },
      { label: 'Ketchup, Salsas y Aderezos', keywords: ['ketchup', 'salsa', 'aderezo', 'mayonesa', 'mostaza'] },
      { label: 'Leche en Polvo', keywords: ['leche en polvo'] },
      { label: 'Mieles y Jaleas', keywords: ['miel', 'jalea', 'mermelada'] },
      { label: 'Pastas', keywords: ['pasta', 'espagueti', 'fideo', 'macarron', 'macarrón'] },
      { label: 'Snacks', keywords: ['snack', 'papita', 'churro', 'mani', 'maní'] },
      { label: 'Sopas', keywords: ['sopa', 'consome', 'consomé', 'maruchan'] },
    ],
  },
  {
    categoryKeywords: ['carne', 'res', 'cerdo', 'pollo', 'ave'],
    items: [
      { label: 'Carne de Res', keywords: ['res', 'lomo', 'posta', 'bistec', 'puyazo', 'churrasco', 'entraña'] },
      { label: 'Carne de Cerdo', keywords: ['cerdo', 'lomo de cerdo', 'posta de cerdo', 'chuleta'] },
      { label: 'Pollo y Aves', keywords: ['pollo', 'pechuga', 'muslo', 'ala', 'pierna'] },
      { label: 'Costillas', keywords: ['costilla'] },
      { label: 'Carne Molida', keywords: ['molida'] },
      { label: 'Cortes Especiales', keywords: ['ribeye', 't-bone', 'tomahawk', 'picanha', 'new york', 'filete'] },
    ],
  },
  {
    categoryKeywords: ['embutido', 'chorizo'],
    items: [
      { label: 'Chorizos', keywords: ['chorizo'] },
      { label: 'Salchichas', keywords: ['salchicha', 'hot dog'] },
      { label: 'Jamones', keywords: ['jamon', 'jamón'] },
      { label: 'Mortadelas', keywords: ['mortadela'] },
      { label: 'Tocino y Tocineta', keywords: ['tocino', 'tocineta', 'bacon'] },
    ],
  },
  {
    categoryKeywords: ['lacte', 'lácte', 'queso', 'huevo', 'leche'],
    items: [
      { label: 'Leche', keywords: ['leche'] },
      { label: 'Quesos', keywords: ['queso', 'quesillo', 'cuajada'] },
      { label: 'Crema y Mantequilla', keywords: ['crema', 'mantequilla', 'margarina'] },
      { label: 'Huevos', keywords: ['huevo'] },
      { label: 'Yogurt', keywords: ['yogurt', 'yogur'] },
    ],
  },
  {
    categoryKeywords: ['fruta', 'verdura', 'vegetal', 'hierba'],
    items: [
      { label: 'Frutas Frescas', keywords: ['manzana', 'banano', 'platano', 'plátano', 'naranja', 'limon', 'limón', 'piña', 'sandia', 'sandía', 'melon', 'melón', 'uva', 'papaya'] },
      { label: 'Verduras y Hortalizas', keywords: ['tomate', 'cebolla', 'chiltoma', 'chile', 'pepino', 'repollo', 'lechuga', 'zanahoria', 'ayote'] },
      { label: 'Tubérculos y Raíces', keywords: ['papa', 'yuca', 'quequisque', 'malanga', 'camote'] },
      { label: 'Hierbas y Aromáticas', keywords: ['cilantro', 'culantro', 'hierbabuena', 'perejil', 'ajo'] },
    ],
  },
  {
    categoryKeywords: ['bebida', 'refresc', 'gaseos', 'jugo'],
    items: [
      { label: 'Gaseosas', keywords: ['coca', 'pepsi', 'gaseosa', 'soda', 'fanta', 'sprite', 'rojita'] },
      { label: 'Jugos y Néctares', keywords: ['jugo', 'nectar', 'néctar'] },
      { label: 'Agua', keywords: ['agua'] },
      { label: 'Bebidas Energizantes', keywords: ['energiz', 'gatorade', 'powerade', 'monster', 'red bull', 'raptor'] },
      { label: 'Té Frío', keywords: ['te frio', 'té frío', 'fuze', 'lipton'] },
      { label: 'Cervezas y Licores', keywords: ['cerveza', 'ron', 'vino', 'licor', 'whisky'] },
    ],
  },
  {
    categoryKeywords: ['pan', 'repost', 'snack', 'dulc'],
    items: [
      { label: 'Pan de Molde', keywords: ['molde', 'bimbo', 'sandwich'] },
      { label: 'Pan Dulce y Repostería', keywords: ['dulce', 'repost', 'pastel', 'queque', 'dona'] },
      { label: 'Tortillas y Rosquillas', keywords: ['tortilla', 'rosquilla', 'cosa de horno'] },
      { label: 'Galletas y Snacks', keywords: ['galleta', 'snack'] },
    ],
  },
  {
    categoryKeywords: ['limpieza', 'hogar', 'aseo'],
    items: [
      { label: 'Detergentes', keywords: ['detergente', 'jabon', 'jabón', 'suavizante'] },
      { label: 'Desinfectantes y Cloro', keywords: ['cloro', 'desinfectante', 'pino', 'lysol'] },
      { label: 'Lavaplatos', keywords: ['lavaplatos', 'axion'] },
      { label: 'Papel y Desechables', keywords: ['papel', 'servilleta', 'toalla', 'vaso', 'plato'] },
    ],
  },
  {
    categoryKeywords: ['personal', 'higiene'],
    items: [
      { label: 'Jabones de Baño', keywords: ['jabon', 'jabón'] },
      { label: 'Shampoo y Acondicionador', keywords: ['shampoo', 'champu', 'acondicionador'] },
      { label: 'Desodorantes', keywords: ['desodorante'] },
      { label: 'Cuidado Bucal', keywords: ['pasta dental', 'cepillo', 'colgate', 'enjuague'] },
    ],
  },
  {
    categoryKeywords: ['mascota'],
    items: [
      { label: 'Alimento para Perros', keywords: ['perro', 'dog'] },
      { label: 'Alimento para Gatos', keywords: ['gato', 'cat'] },
    ],
  },
]

export function getCategorySubcategories(
  categoryName: string,
  categoryProducts: Product[],
): CategorySubItem[] {
  const lowerCat = categoryName.toLowerCase()
  const matchedRule = SUBCATEGORY_RULES_BY_CATEGORY.find((group) =>
    group.categoryKeywords.some((kw) => lowerCat.includes(kw)),
  )

  if (matchedRule) {
    const matchedItems: CategorySubItem[] = []
    for (const rule of matchedRule.items) {
      const hasMatch = categoryProducts.some((p) => {
        const text = `${p.name} ${p.brand || ''}`.toLowerCase()
        return rule.keywords.some((kw) => text.includes(kw))
      })
      if (hasMatch) {
        matchedItems.push({
          label: rule.label,
          searchTerm: rule.keywords[0],
        })
      }
    }
    if (matchedItems.length >= 2) {
      return matchedItems.sort((a, b) =>
        a.label.localeCompare(b.label, 'es', { sensitivity: 'base' }),
      )
    }
  }

  return categoryProducts
    .map((p) => ({
      label: p.name,
      productId: p.id,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, 'es', { sensitivity: 'base' }))
}
