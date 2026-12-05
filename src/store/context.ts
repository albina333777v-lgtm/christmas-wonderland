/* Общие типы, контекст и хук магазина (отдельный файл — чтобы горячая перезагрузка не ломала корзину). */
import { createContext, useContext } from 'react'

export interface CartLine {
  key: string // id товара или набора
  kind: 'product' | 'set'
  name: string
  price: number
  image: string
  qty: number
}

export type Modal =
  | { type: 'product'; id: string }
  | { type: 'set'; id: string }
  | { type: 'look'; id: string }
  | { type: 'photo'; src: string; alt: string }
  | { type: 'info'; id: 'about' | 'delivery' }
  | null

export interface ShopState {
  cart: CartLine[]
  favorites: string[]
  cartCount: number
  cartTotal: number
  drawer: 'cart' | 'favorites' | null
  modal: Modal
  toast: string | null
  pulse: number // меняется при добавлении — для анимации иконки корзины
  addProduct: (id: string, qty?: number) => void
  addSet: (id: string) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  openDrawer: (d: 'cart' | 'favorites' | null) => void
  openModal: (m: Modal) => void
}


export const Ctx = createContext<ShopState | null>(null)

export const useShop = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('useShop вне ShopProvider')
  return c
}
