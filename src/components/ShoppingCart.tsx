/* Боковая панель: корзина (с оформлением заказа) и избранное. */
import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice, img, productById } from '../data/catalog'
import { useShop } from '../store/context'
import { DELIVERY_PRICE, FREE_DELIVERY_FROM, submitOrder, whatsappOrderLink } from '../lib/orders'
import type { Order, OrderForm } from '../lib/orders'
import { Ornament, Sparkle } from './Decor'

type Step = 'cart' | 'checkout' | 'done'

const field =
  'h-12 w-full rounded-xl border border-gold/30 bg-white px-4 text-[15px] outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15'

export default function ShoppingCart() {
  const shop = useShop()
  const { drawer, openDrawer, cart, cartTotal, cartCount, favorites } = shop
  const [step, setStep] = useState<Step>('cart')
  const [form, setForm] = useState<OrderForm>({ name: '', phone: '+996 ', address: '', date: '', comment: '' })
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ id: string; order: Order } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && openDrawer(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawer, openDrawer])

  useEffect(() => {
    if (drawer === 'cart' && step === 'done' && cart.length > 0) setStep('cart')
  }, [drawer, cart.length, step])

  const delivery = cartTotal >= FREE_DELIVERY_FROM || cartTotal === 0 ? 0 : DELIVERY_PRICE
  const total = cartTotal + delivery

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const digits = form.phone.replace(/\D/g, '')
    if (form.name.trim().length < 2) return setError('Укажите имя — так курьер будет знать, кого спросить.')
    if (digits.length < 12) return setError('Проверьте номер телефона: нужно 9 цифр после +996.')
    if (form.address.trim().length < 5) return setError('Укажите адрес доставки по Бишкеку.')
    setError('')
    setSending(true)
    const order: Order = { ...form, lines: cart, total }
    const res = await submitOrder(order)
    setSending(false)
    setDone({ id: res.id, order })
    shop.clearCart()
    setStep('done')
  }

  const close = () => {
    openDrawer(null)
    if (step === 'done') setTimeout(() => setStep('cart'), 400)
  }

  return (
    <AnimatePresence>
      {drawer && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={drawer === 'cart' ? 'Корзина' : 'Избранное'}>
          <motion.div
            className="absolute inset-0 bg-[#140a0c]/55 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-milk shadow-[-30px_0_60px_-20px_rgba(0,0,0,.5)]"
          >
            {/* Шапка панели */}
            <div className="velvet-wine relative overflow-hidden px-6 pb-5 pt-6 text-milk">
              <Ornament color="gold" size={46} gloss string={30} className="sway absolute right-20 top-[-30px] opacity-90" />
              <Ornament color="pine" size={34} string={14} className="sway absolute right-[118px] top-[-12px]" style={{ '--sw': '9s' } as CSSProperties} />
              <div className="relative flex items-center justify-between">
                <p className="flex items-center gap-2 font-display text-[26px]">
                  <Sparkle size={14} className="text-gold" />
                  {drawer === 'cart' ? (step === 'checkout' ? 'Оформление' : 'Корзина') : 'Избранное'}
                </p>
                <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label="Закрыть">
                  <X size={22} />
                </button>
              </div>
              <div className="relative mt-4 flex gap-2">
                {(['cart', 'favorites'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      openDrawer(d)
                      if (step !== 'done') setStep('cart')
                    }}
                    className={`rounded-full px-4 py-1.5 text-[14px] transition ${
                      drawer === d ? 'bg-gold text-wine-deep' : 'text-cream/80 ring-1 ring-gold/40 hover:ring-gold'
                    }`}
                  >
                    {d === 'cart' ? `Корзина · ${cartCount}` : `Избранное · ${favorites.length}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {drawer === 'favorites' && <Favorites />}

              {drawer === 'cart' && step === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <Empty
                      title="В корзине пока пусто"
                      text="Загляните в каталог — там шары, венки и гирлянды для самого красивого праздника."
                      onAction={() => {
                        close()
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                    />
                  ) : (
                    <ul className="space-y-4">
                      <AnimatePresence initial={false}>
                        {cart.map((l) => (
                          <motion.li
                            key={l.key}
                            layout
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.35 }}
                            className="gold-ring flex gap-4 rounded-2xl bg-white p-3"
                          >
                            <img src={img(l.image, 160, 160)} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-display text-[16px] leading-snug text-wine-deep">{l.name}</p>
                                <button
                                  type="button"
                                  onClick={() => shop.remove(l.key)}
                                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-soft transition hover:bg-wine/10 hover:text-wine"
                                  aria-label={`Удалить ${l.name}`}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                              <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                                <div className="flex items-center rounded-full ring-1 ring-gold/40">
                                  <button type="button" onClick={() => shop.setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream" aria-label="Меньше">
                                    <Minus size={14} />
                                  </button>
                                  <span className="w-7 text-center text-[15px] tabular-nums" aria-live="polite">
                                    {l.qty}
                                  </span>
                                  <button type="button" onClick={() => shop.setQty(l.key, l.qty + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream" aria-label="Больше">
                                    <Plus size={14} />
                                  </button>
                                </div>
                                <span className="font-display text-[17px] tabular-nums">{formatPrice(l.price * l.qty)}</span>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </>
              )}

              {drawer === 'cart' && step === 'checkout' && (
                <form id="checkout" onSubmit={submit} className="space-y-4" noValidate>
                  <button type="button" onClick={() => setStep('cart')} className="mb-2 inline-flex items-center gap-2 text-[14px] text-wine hover:underline">
                    <ArrowLeft size={16} /> Вернуться в корзину
                  </button>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] text-ink-soft">Имя</span>
                    <input className={field} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] text-ink-soft">Телефон</span>
                    <input className={field} type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] text-ink-soft">Адрес доставки в Бишкеке</span>
                    <input className={field} autoComplete="street-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] text-ink-soft">Желаемая дата доставки</span>
                    <input className={field} type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] text-ink-soft">Комментарий (необязательно)</span>
                    <textarea
                      rows={3}
                      className={`${field} h-auto py-3`}
                      value={form.comment}
                      onChange={(e) => setForm({ ...form, comment: e.target.value })}
                      placeholder="Например: упаковать как подарок, позвонить за час"
                    />
                  </label>
                  {error && (
                    <p role="alert" className="rounded-xl bg-wine/8 px-4 py-3 text-[14px] text-wine">
                      {error}
                    </p>
                  )}
                  <p className="text-[13px] leading-relaxed text-ink-soft">
                    Это демонстрационная версия: заказ не отправляется в магазин. После подтверждения вы сможете продублировать его в WhatsApp.
                  </p>
                </form>
              )}

              {drawer === 'cart' && step === 'done' && done && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-8 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-deep text-milk shadow-[0_10px_30px_-10px_rgba(201,162,74,.9)]">
                    <Check size={34} />
                  </span>
                  <p className="mt-6 font-display text-[28px] text-wine-deep">Заказ {done.id} принят</p>
                  <p className="mt-3 text-ink-soft">
                    Спасибо, {done.order.name.split(' ')[0]}! Мы позвоним по номеру {done.order.phone}, чтобы подтвердить доставку.
                  </p>
                  <a href={whatsappOrderLink(done.order, done.id)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
                    Отправить заказ в WhatsApp
                  </a>
                  <button type="button" onClick={close} className="mt-4 block w-full text-[14px] text-wine hover:underline">
                    Вернуться к покупкам
                  </button>
                </motion.div>
              )}
            </div>

            {/* Итог */}
            {drawer === 'cart' && step !== 'done' && cart.length > 0 && (
              <div className="border-t border-gold/25 bg-white/60 px-6 pb-6 pt-5 backdrop-blur">
                {cartTotal < FREE_DELIVERY_FROM ? (
                  <div className="mb-4">
                    <p className="text-[13.5px] text-ink-soft">
                      До бесплатной доставки — {formatPrice(FREE_DELIVERY_FROM - cartTotal)}
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light"
                        animate={{ width: `${Math.min(100, (cartTotal / FREE_DELIVERY_FROM) * 100)}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="mb-4 text-[13.5px] text-pine">Доставка по Бишкеку — бесплатно</p>
                )}
                <dl className="space-y-1.5 text-[15px]">
                  <div className="flex justify-between">
                    <dt className="text-ink-soft">Товары ({cartCount})</dt>
                    <dd className="tabular-nums">{formatPrice(cartTotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-soft">Доставка</dt>
                    <dd className="tabular-nums">{delivery ? formatPrice(delivery) : 'бесплатно'}</dd>
                  </div>
                  <div className="flex justify-between pt-2 font-display text-[22px] text-wine-deep">
                    <dt>Итого</dt>
                    <dd className="tabular-nums">{formatPrice(total)}</dd>
                  </div>
                </dl>
                {step === 'cart' ? (
                  <button type="button" onClick={() => setStep('checkout')} className="btn-gold mt-5 w-full">
                    Оформить заказ
                  </button>
                ) : (
                  <button type="submit" form="checkout" disabled={sending} className="btn-gold mt-5 w-full disabled:opacity-60">
                    {sending ? 'Отправляем…' : 'Подтвердить заказ'}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

function Empty({ title, text, onAction }: { title: string; text: string; onAction: () => void }) {
  return (
    <div className="py-12 text-center">
      <Ornament color="wine" size={70} string={40} className="sway mx-auto" />
      <p className="mt-6 font-display text-2xl text-wine-deep">{title}</p>
      <p className="mx-auto mt-3 max-w-xs text-ink-soft">{text}</p>
      <button type="button" onClick={onAction} className="btn-wine mt-7">
        Перейти в каталог
      </button>
    </div>
  )
}

function Favorites() {
  const { favorites, toggleFavorite, addProduct, openModal, openDrawer } = useShop()
  const items = favorites.map(productById).filter((p) => !!p)
  if (!items.length)
    return (
      <Empty
        title="Здесь появятся любимые украшения"
        text="Нажмите на сердечко у товара, чтобы сохранить его и вернуться позже."
        onAction={() => {
          openDrawer(null)
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
    )
  return (
    <ul className="space-y-4">
      {items.map((p) => (
        <li key={p.id} className="gold-ring flex gap-4 rounded-2xl bg-white p-3">
          <button type="button" onClick={() => openModal({ type: 'product', id: p.id })} className="shrink-0">
            <img src={img(p.image, 160, 160)} alt={p.name} className="h-20 w-20 rounded-xl object-cover" />
          </button>
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="font-display text-[16px] leading-snug text-wine-deep">{p.name}</p>
            <p className="mt-0.5 text-[15px]">{formatPrice(p.price)}</p>
            <div className="mt-auto flex gap-2 pt-2">
              <button type="button" onClick={() => addProduct(p.id)} className="btn-wine !px-3.5 !py-2 !text-[13px]">
                <ShoppingBag size={14} /> В корзину
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(p.id)}
                className="grid h-9 w-9 place-items-center rounded-full text-wine ring-1 ring-wine/20 hover:bg-wine/10"
                aria-label="Убрать из избранного"
              >
                <Heart size={15} className="fill-wine" />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
