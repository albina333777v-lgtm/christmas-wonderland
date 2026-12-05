/* Все всплывающие окна: подробности товара, состав набора, «повторить оформление», увеличенное фото, инфо-страницы. */
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { categories, formatPrice, giftSets, img, interiors, productById, SHOP } from '../data/catalog'
import type { Product } from '../data/catalog'
import { useShop } from '../store/context'
import type { Modal } from '../store/context'
import { Sparkle } from './Decor'
import { Bow } from './GiftBoxes'
import { DELIVERY_PRICE, FREE_DELIVERY_FROM } from '../lib/orders'

function Shell({ children, onClose, wide = false, label }: { children: ReactNode; onClose: () => void; wide?: boolean; label: string }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={label}>
      <motion.div
        className="absolute inset-0 bg-[#140a0c]/65 backdrop-blur-[4px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`relative max-h-[92svh] w-full overflow-y-auto rounded-t-[28px] bg-milk shadow-2xl ring-1 ring-gold/30 sm:rounded-[28px] ${
          wide ? 'sm:max-w-[1040px]' : 'sm:max-w-[720px]'
        }`}
      >
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="mr-4 mt-4 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-milk/90 text-wine-deep shadow ring-1 ring-gold/30 backdrop-blur hover:bg-white"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  )
}

function ProductView({ p }: { p: Product }) {
  const { addProduct, toggleFavorite, favorites, openModal } = useShop()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const fav = favorites.includes(p.id)
  const cat = categories.find((c) => c.id === p.category)
  return (
    <div className="grid md:grid-cols-2">
      <div className="relative aspect-square bg-cream md:aspect-auto md:min-h-[560px]">
        <img src={img(p.image, 1000, 1000)} alt={p.name} className="absolute inset-0 h-full w-full object-cover md:rounded-l-[28px]" />
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <p className="text-[14px] text-gold-deep">{cat?.name}</p>
        <h3 className="mt-2 font-display text-[30px] leading-tight text-wine-deep">{p.name}</h3>
        <p className="mt-3 font-display text-[26px]">{formatPrice(p.price)}</p>
        <p className="mt-5 leading-relaxed text-ink-soft">{p.description}</p>
        <ul className="mt-5 space-y-2 text-[15px]">
          {p.details.map((d) => (
            <li key={d} className="flex gap-2.5">
              <Sparkle size={10} className="mt-1.5 shrink-0 text-gold" />
              {d}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <div className="flex items-center rounded-full ring-1 ring-gold/40">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center" aria-label="Меньше">
              <Minus size={16} />
            </button>
            <span className="w-8 text-center tabular-nums">{qty}</span>
            <button type="button" onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center" aria-label="Больше">
              <Plus size={16} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              addProduct(p.id, qty)
              setAdded(true)
              setTimeout(() => setAdded(false), 1800)
            }}
            className="btn-gold flex-1 whitespace-nowrap"
          >
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
            {added ? 'Добавлено' : qty > 1 ? `В корзину · ${formatPrice(p.price * qty)}` : 'В корзину'}
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(p.id)}
            aria-pressed={fav}
            aria-label={fav ? 'Убрать из избранного' : 'В избранное'}
            className="grid h-12 w-12 place-items-center rounded-full text-wine ring-1 ring-wine/25 hover:bg-wine/5"
          >
            <Heart size={19} className={fav ? 'fill-wine' : ''} />
          </button>
        </div>
        <p className="mt-5 text-[13.5px] text-ink-soft">
          Доставка по Бишкеку {formatPrice(DELIVERY_PRICE)}, от {formatPrice(FREE_DELIVERY_FROM)} — бесплатно. Упакуем в подарочную коробку.
        </p>
        <button type="button" onClick={() => openModal(null)} className="mt-3 self-start text-[14px] text-wine underline decoration-gold/50 underline-offset-4 sm:hidden">
          Закрыть
        </button>
      </div>
    </div>
  )
}

function ItemsList({ items }: { items: { p: Product; qty: number }[] }) {
  const { openModal } = useShop()
  return (
    <ul className="divide-y divide-gold/20">
      {items.map(({ p, qty }) => (
        <li key={p.id} className="flex items-center gap-4 py-3.5">
          <button type="button" onClick={() => openModal({ type: 'product', id: p.id })} className="shrink-0">
            <img src={img(p.image, 140, 140)} alt="" loading="lazy" className="h-16 w-16 rounded-xl object-cover ring-1 ring-gold/30" />
          </button>
          <div className="min-w-0 flex-1">
            <button type="button" onClick={() => openModal({ type: 'product', id: p.id })} className="text-left font-display text-[16px] text-wine-deep hover:underline">
              {p.name}
            </button>
            <p className="text-[13.5px] text-ink-soft">{p.short}</p>
          </div>
          <span className="shrink-0 text-right text-[14px] tabular-nums">
            × {qty}
            <span className="block text-ink-soft">{formatPrice(p.price * qty)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function SetView({ id }: { id: string }) {
  const { addSet, openModal } = useShop()
  const s = giftSets.find((g) => g.id === id)
  if (!s) return null
  const items = s.items.map((it) => ({ p: productById(it.productId)!, qty: it.qty })).filter((x) => x.p)
  const worth = items.reduce((n, x) => n + x.p.price * x.qty, 0)
  return (
    <div>
      <div className="relative aspect-[16/8] overflow-hidden sm:rounded-t-[28px]">
        <img src={img(s.image, 1200, 600)} alt={`Набор ${s.name}`} className="h-full w-full object-cover" />
        <span className="absolute inset-y-0 left-[18%] w-[5%]" style={{ background: `linear-gradient(90deg, rgba(0,0,0,.3), ${s.ribbon}, rgba(255,255,255,.4), ${s.ribbon}, rgba(0,0,0,.3))` }} />
        <Bow color={s.ribbon} className="absolute left-[20.5%] top-[22%] w-[18%] -translate-x-1/2 -translate-y-1/2" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-6 right-6 text-milk sm:bottom-7 sm:left-9">
          <p className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-none">{s.name}</p>
          <p className="mt-1 font-script text-[22px] text-gold-light">{s.subtitle}</p>
        </div>
      </div>
      <div className="p-6 sm:p-9">
        <p className="leading-relaxed text-ink-soft">{s.description}</p>
        <p className="mt-6 font-display text-[20px] text-wine-deep">Что внутри</p>
        <ItemsList items={items} />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-cream/60 p-5">
          <div>
            <p className="font-display text-[26px]">{formatPrice(s.price)}</p>
            <p className="text-[14px] text-ink-soft">
              По отдельности — <s>{formatPrice(worth)}</s>, выгода {formatPrice(worth - s.price)}
            </p>
          </div>
          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              addSet(s.id)
              openModal(null)
            }}
          >
            <ShoppingBag size={18} /> Добавить набор в корзину
          </button>
        </div>
      </div>
    </div>
  )
}

function LookView({ id }: { id: string }) {
  const { addProduct, openModal } = useShop()
  const look = interiors.find((x) => x.id === id)
  if (!look) return null
  const items = look.productIds.map((pid) => ({ p: productById(pid)!, qty: 1 })).filter((x) => x.p)
  const sum = items.reduce((n, x) => n + x.p.price, 0)
  return (
    <div className="grid md:grid-cols-[5fr_6fr]">
      <div className="relative aspect-[4/3] md:aspect-auto">
        <img src={img(look.image, 900)} alt={look.caption} className="absolute inset-0 h-full w-full object-cover md:rounded-l-[28px]" />
      </div>
      <div className="p-6 sm:p-9">
        <p className="text-[14px] text-gold-deep">Повторить оформление</p>
        <h3 className="mt-1 font-display text-[30px] leading-tight text-wine-deep">{look.name}</h3>
        <p className="mt-2 text-ink-soft">{look.caption}. Вот что понадобится, чтобы собрать такой же интерьер дома:</p>
        <div className="mt-4">
          <ItemsList items={items} />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-[22px]">{formatPrice(sum)}</p>
          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              items.forEach((x) => addProduct(x.p.id))
              openModal(null)
            }}
          >
            <ShoppingBag size={18} /> Добавить всё в корзину
          </button>
        </div>
      </div>
    </div>
  )
}

const INFO = {
  about: {
    title: 'О магазине',
    body: [
      'Christmas Wonderland — магазин новогоднего декора в Бишкеке. Мы собираем украшения, которые хочется доставать из коробки год за годом: стеклянные шары ручной работы, бархатные банты, густые венки и тёплые гирлянды.',
      'Поможем подобрать украшения под ваш интерьер: пришлите фото комнаты в WhatsApp — и мы предложим 2–3 варианта оформления.',
    ],
  },
  delivery: {
    title: 'Доставка и оплата',
    body: [
      `Доставка по Бишкеку — ${formatPrice(DELIVERY_PRICE)}, при заказе от ${formatPrice(FREE_DELIVERY_FROM)} — бесплатно. Привозим в удобный день с 10:00 до 21:00.`,
      'Самовывоз — из шоурума по адресу ' + SHOP.address + '.',
      'Оплата наличными или картой курьеру, переводом через банковское приложение. Онлайн-оплата на сайте появится позже.',
      'Каждый заказ упаковываем в подарочную коробку с лентой — бесплатно.',
    ],
  },
}

export default function Modals() {
  const { modal, openModal } = useShop()
  const close = () => openModal(null)

  useEffect(() => {
    if (!modal) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && openModal(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal, openModal])

  const content = (m: NonNullable<Modal>) => {
    switch (m.type) {
      case 'product': {
        const p = productById(m.id)
        return p ? (
          <Shell onClose={close} wide label={p.name} key={`p-${m.id}`}>
            <ProductView p={p} />
          </Shell>
        ) : null
      }
      case 'set':
        return (
          <Shell onClose={close} label="Подарочный набор" key={`s-${m.id}`}>
            <SetView id={m.id} />
          </Shell>
        )
      case 'look':
        return (
          <Shell onClose={close} wide label="Повторить оформление" key={`l-${m.id}`}>
            <LookView id={m.id} />
          </Shell>
        )
      case 'info': {
        const info = INFO[m.id]
        return (
          <Shell onClose={close} label={info.title} key={`i-${m.id}`}>
            <div className="p-7 sm:p-10">
              <Sparkle size={16} className="text-gold" />
              <h3 className="mt-3 font-display text-[32px] text-wine-deep">{info.title}</h3>
              <div className="mt-5 space-y-4 leading-relaxed text-ink-soft">
                {info.body.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </Shell>
        )
      }
      case 'photo':
        return (
          <motion.div
            key="photo"
            className="fixed inset-0 z-[70] grid place-items-center bg-[#0d0708]/92 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={m.alt}
          >
            <motion.img
              src={m.src}
              alt={m.alt}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[88svh] max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-gold/40"
            />
            <p className="mt-4 text-center text-cream/80">{m.alt}</p>
            <button type="button" onClick={close} aria-label="Закрыть" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-milk hover:bg-white/20">
              <X size={22} />
            </button>
          </motion.div>
        )
    }
  }

  return <AnimatePresence>{modal && content(modal)}</AnimatePresence>
}

/** Всплывающее уведомление внизу экрана. */
export function Toast() {
  const { toast, openDrawer } = useShop()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex justify-center px-4 sm:bottom-8" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.button
            type="button"
            onClick={() => openDrawer('cart')}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-pine-deep px-5 py-3 text-[14.5px] text-milk shadow-[0_15px_40px_-10px_rgba(0,0,0,.6)] ring-1 ring-gold/50"
          >
            <Sparkle size={12} className="text-gold" />
            {toast}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
