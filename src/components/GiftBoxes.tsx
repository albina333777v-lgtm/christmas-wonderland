/* «Подарки, наполненные волшебством» — готовые наборы в виде подарочных коробок с атласной лентой и бантом. */
import { useId, useRef } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { formatPrice, giftSets, img, productById } from '../data/catalog'
import type { GiftSet } from '../data/catalog'
import { useShop } from '../store/context'
import { flyToCart } from '../lib/fly'
import { Ornament, Parallax, SectionTitle } from './Decor'

/** Объёмный атласный бант. */
export function Bow({ color, className = '' }: { color: string; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden viewBox="0 0 120 90" className={className} style={{ filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.35))' }}>
      <defs>
        <linearGradient id={`r${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".25" stopColor={color} />
          <stop offset=".6" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
      </defs>
      {/* хвосты */}
      <path d="M57 44 L36 86 L46 80 L52 88 L60 48 Z" fill={`url(#r${id})`} />
      <path d="M63 44 L84 86 L74 80 L68 88 L60 48 Z" fill={`url(#r${id})`} />
      {/* петли */}
      <path d="M60 42 C40 8 6 10 10 34 C13 54 42 50 60 42 Z" fill={`url(#r${id})`} />
      <path d="M60 42 C80 8 114 10 110 34 C107 54 78 50 60 42 Z" fill={`url(#r${id})`} />
      <path d="M58 41 C44 22 22 20 20 32" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="2" />
      <path d="M62 41 C76 22 98 20 100 32" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="2" />
      {/* узел */}
      <ellipse cx="60" cy="43" rx="10" ry="9" fill={`url(#r${id})`} />
      <ellipse cx="57" cy="40" rx="4" ry="2.5" fill="#fff" opacity=".45" />
    </svg>
  )
}

function SetCard({ set, i }: { set: GiftSet; i: number }) {
  const { addSet, openModal } = useShop()
  const boxRef = useRef<HTMLDivElement>(null)
  const count = set.items.reduce((n, it) => n + it.qty, 0)
  const worth = set.items.reduce((n, it) => n + (productById(it.productId)?.price ?? 0) * it.qty, 0)
  const satin = `linear-gradient(90deg, rgba(0,0,0,.28), ${set.ribbon} 22%, rgba(255,255,255,.45) 48%, ${set.ribbon} 70%, rgba(0,0,0,.3))`

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (i % 2) * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div ref={boxRef} className="relative">
        {/* Коробка */}
        <button
          type="button"
          onClick={() => openModal({ type: 'set', id: set.id })}
          className="relative block aspect-[5/4] w-full overflow-hidden rounded-[18px] shadow-[0_30px_60px_-25px_rgba(0,0,0,.7),inset_0_0_0_1px_rgba(236,213,154,.35)] transition-transform duration-700 group-hover:-translate-y-1.5"
          aria-label={`Посмотреть набор ${set.name}`}
        >
          <img
            src={img(set.image, 900, 720)}
            alt={`Набор ${set.name}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40" />
          {/* атласная лента крест-накрест */}
          <span className="absolute inset-y-0 left-[24%] w-[9%] shadow-[0_0_12px_rgba(0,0,0,.35)]" style={{ background: satin }} />
          <span
            className="absolute inset-x-0 top-[26%] h-[11%] shadow-[0_0_12px_rgba(0,0,0,.35)]"
            style={{ background: satin.replace('90deg', '180deg') }}
          />
        </button>
        <Bow
          color={set.ribbon}
          className="pointer-events-none absolute left-[28.5%] top-[31.5%] w-[34%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:-translate-y-[58%] group-hover:rotate-[-4deg]"
        />
      </div>

      <div className="mt-7 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[28px] leading-tight text-milk sm:text-[32px]">{set.name}</h3>
          <span className="whitespace-nowrap font-display text-[22px] text-gold-light">{formatPrice(set.price)}</span>
        </div>
        <p className="font-script text-[22px] text-gold-light/85">{set.subtitle}</p>
        <p className="mt-3 max-w-md leading-relaxed text-cream/80">{set.description}</p>
        <p className="mt-2 text-[14px] text-cream/55">
          {count} предметов · по отдельности {formatPrice(worth)}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => openModal({ type: 'set', id: set.id })} className="btn-ghost text-cream">
            Посмотреть набор
          </button>
          <button
            type="button"
            onClick={() => {
              flyToCart(boxRef.current, img(set.image, 200, 200))
              addSet(set.id)
            }}
            className="btn-gold !py-3"
          >
            <ShoppingBag size={17} /> Добавить в корзину
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function GiftBoxes() {
  return (
    <section id="gift-sets" className="velvet-wine relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Parallax speed={60} className="-left-8 top-24 hidden md:block">
        <Ornament color="gold" size={110} gloss string={0} />
      </Parallax>
      <Parallax speed={45} className="-right-10 bottom-32 hidden md:block">
        <Ornament color="pine" size={130} string={0} />
      </Parallax>
      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionTitle
          dark
          title="Подарки, наполненные волшебством"
          subtitle="Идеально подобранные сочетания для тех, кто любит красоту в каждой детали."
        />
        <div className="mt-16 grid gap-x-12 gap-y-20 md:grid-cols-2">
          {giftSets.map((s, i) => (
            <SetCard key={s.id} set={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
