import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useShop } from '../store/context'
import { Sparkle } from './Decor'

const NAV = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#styles', label: 'Стили' },
  { href: '#inspiration', label: 'Вдохновение' },
  { href: '#gift-sets', label: 'Наборы' },
  { href: '#contacts', label: 'Контакты' },
]

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="Christmas Wonderland — на главную">
      <Sparkle size={18} className="text-gold transition-transform duration-700 group-hover:rotate-90" />
      <span className="leading-none">
        <span className={`block font-display text-[19px] tracking-wide sm:text-[21px] ${light ? 'text-milk' : 'text-wine-deep'}`}>
          Christmas Wonderland
        </span>
      </span>
    </a>
  )
}

export const focusSearch = () => {
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  setTimeout(() => document.getElementById('catalog-search')?.focus({ preventScroll: true }), 700)
}

export default function Header() {
  const { cartCount, favorites, openDrawer, pulse } = useShop()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const solid = scrolled || menu
  const iconBtn = `relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 ${
    solid ? 'text-wine-deep hover:bg-wine/8' : 'text-milk hover:bg-white/10'
  }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-milk/88 shadow-[0_10px_30px_-20px_rgba(67,11,22,.45)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo light={!solid} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основное меню">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`group relative py-2 text-[15px] transition-colors ${solid ? 'text-ink hover:text-wine' : 'text-cream/90 hover:text-milk'}`}
            >
              {n.label}
              <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-0.5">
          <button className={iconBtn} onClick={focusSearch} aria-label="Поиск по каталогу">
            <Search size={20} strokeWidth={1.6} />
          </button>
          <button className={iconBtn} onClick={() => openDrawer('favorites')} aria-label={`Избранное: ${favorites.length}`}>
            <Heart size={20} strokeWidth={1.6} />
            {favorites.length > 0 && (
              <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-wine-deep">
                {favorites.length}
              </span>
            )}
          </button>
          <motion.button
            key={pulse}
            animate={pulse ? { scale: [1, 1.25, 0.95, 1] } : undefined}
            transition={{ duration: 0.6 }}
            className={iconBtn}
            onClick={() => openDrawer('cart')}
            aria-label={`Корзина: ${cartCount} шт.`}
            id="cart-button"
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-wine px-1 text-[10px] font-semibold text-milk ring-2 ring-gold/60">
                {cartCount}
              </span>
            )}
          </motion.button>
          <button className={`${iconBtn} lg:hidden`} onClick={() => setMenu((m) => !m)} aria-label="Меню" aria-expanded={menu}>
            {menu ? <X size={22} /> : <Menu size={22} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/20 lg:hidden"
            aria-label="Мобильное меню"
          >
            <ul className="px-5 py-4">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setMenu(false)}
                    className="flex items-center justify-between border-b border-gold/15 py-4 font-display text-xl text-wine-deep"
                  >
                    {n.label}
                    <Sparkle size={10} className="text-gold" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
