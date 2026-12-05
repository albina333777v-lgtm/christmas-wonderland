/*
 * «Мозг» магазина: корзина, избранное, открытые окна.
 * Данные корзины и избранного сохраняются в localStorage — не пропадут после перезагрузки.
 * Когда появится настоящий бэкенд, достаточно заменить функцию submitOrder (см. lib/orders.ts).
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { giftSets, productById } from '../data/catalog'
import { Ctx } from './context'
import type { CartLine, Modal, ShopState } from './context'

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load('cw-cart', []))
  const [favorites, setFavorites] = useState<string[]>(() => load('cw-fav', []))
  const [drawer, setDrawer] = useState<'cart' | 'favorites' | null>(null)
  const [modal, setModal] = useState<Modal>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [pulse, setPulse] = useState(0)

  useEffect(() => localStorage.setItem('cw-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('cw-fav', JSON.stringify(favorites)), [favorites])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  // Блокируем прокрутку страницы под открытой панелью/окном
  useEffect(() => {
    const locked = drawer !== null || modal !== null
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  }, [drawer, modal])

  const upsert = useCallback((line: Omit<CartLine, 'qty'>, qty: number) => {
    setCart((prev) => {
      const found = prev.find((l) => l.key === line.key)
      if (found) return prev.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { ...line, qty }]
    })
    setPulse((n) => n + 1)
  }, [])

  const addProduct = useCallback(
    (id: string, qty = 1) => {
      const pr = productById(id)
      if (!pr) return
      upsert({ key: pr.id, kind: 'product', name: pr.name, price: pr.price, image: pr.image }, qty)
      setToast(`«${pr.name}» в корзине`)
    },
    [upsert],
  )

  const addSet = useCallback(
    (id: string) => {
      const s = giftSets.find((g) => g.id === id)
      if (!s) return
      upsert({ key: s.id, kind: 'set', name: `Набор ${s.name}`, price: s.price, image: s.image }, 1)
      setToast(`Набор ${s.name} в корзине`)
    },
    [upsert],
  )

  const value = useMemo<ShopState>(
    () => ({
      cart,
      favorites,
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      cartTotal: cart.reduce((n, l) => n + l.qty * l.price, 0),
      drawer,
      modal,
      toast,
      pulse,
      addProduct,
      addSet,
      setQty: (key, qty) =>
        setCart((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)))),
      remove: (key) => setCart((prev) => prev.filter((l) => l.key !== key)),
      clearCart: () => setCart([]),
      toggleFavorite: (id) => {
        const has = favorites.includes(id)
        setToast(has ? 'Убрано из избранного' : 'Добавлено в избранное')
        setFavorites((prev) => (has ? prev.filter((x) => x !== id) : [...prev, id]))
      },
      openDrawer: setDrawer,
      openModal: setModal,
    }),
    [cart, favorites, drawer, modal, toast, pulse, addProduct, addSet],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
