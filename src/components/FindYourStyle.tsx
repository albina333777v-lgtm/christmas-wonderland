/* «Какое Рождество выберете вы?» — выбор стиля фильтрует товары по цветовой гамме. */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { img, products, styles } from '../data/catalog'
import type { StyleId } from '../data/catalog'
import ProductCard from './ProductCard'
import { Ornament, Parallax, SectionTitle, Sparkle } from './Decor'

const ease = [0.22, 1, 0.36, 1] as const

export default function FindYourStyle() {
  const [active, setActive] = useState<StyleId | null>(null)
  const [limit, setLimit] = useState(6)
  const style = styles.find((s) => s.id === active)
  const items = active ? products.filter((p) => p.styles.includes(active)) : []

  const choose = (id: StyleId | null) => {
    setActive(id)
    setLimit(6)
    document.getElementById('styles')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="styles" className="velvet-pine relative scroll-mt-16 overflow-hidden py-24 text-milk sm:py-32">
      <Parallax speed={60} className="-right-8 top-16 hidden md:block">
        <Ornament color="gold" size={120} gloss string={0} />
      </Parallax>
      <Parallax speed={40} className="-left-10 bottom-24 hidden md:block">
        <Ornament color="wine" size={100} string={0} />
      </Parallax>
      {[12, 28, 63, 81, 92].map((l, i) => (
        <Sparkle
          key={i}
          size={8 + (i % 3) * 4}
          className="twinkle absolute text-gold-light/60"
          style={{ left: `${l}%`, top: `${10 + ((i * 37) % 70)}%`, '--td': `${i * 0.6}s` } as CSSProperties}
        />
      ))}

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle
          dark
          title="Какое Рождество выберете вы?"
          subtitle="Выберите настроение — и мы соберём украшения в одной цветовой гамме."
        />

        <AnimatePresence mode="wait">
          {!style ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {styles.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.8, ease }}
                >
                  <motion.button
                    type="button"
                    layoutId={`style-${s.id}`}
                    onClick={() => choose(s.id)}
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[24px] text-left ring-1 ring-gold/25 transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(236,213,154,.5)] hover:ring-gold/70"
                  >
                    <img
                      src={img(s.image, 700, 875)}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <span className="block font-display text-[26px] leading-tight text-milk">{s.name}</span>
                      <span className="mt-1 block font-script text-[20px] leading-tight text-gold-light">{s.title}</span>
                    </span>
                  </motion.button>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-cream/75">{s.description}</p>
                  <button
                    type="button"
                    onClick={() => choose(s.id)}
                    className="mt-3 border-b border-gold/60 pb-1 text-[14px] text-gold-light transition-colors hover:text-milk"
                  >
                    Смотреть подборку
                  </button>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button type="button" onClick={() => choose(null)} className="btn-ghost text-cream">
                  <ArrowLeft size={18} /> Вернуться ко всем коллекциям
                </button>
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Стили">
                  {styles.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={s.id === active}
                      onClick={() => choose(s.id)}
                      className={`rounded-full px-4 py-2 text-[14px] transition-all duration-300 ${
                        s.id === active ? 'bg-gold text-wine-deep' : 'text-cream/80 ring-1 ring-gold/30 hover:ring-gold'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <motion.div
                  layoutId={`style-${style.id}`}
                  className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-gold/40 lg:sticky lg:top-28 lg:self-start"
                >
                  <AnimatePresence mode="popLayout">
                    <motion.img
                      key={style.id}
                      src={img(style.image, 900, 1125)}
                      alt={`Композиция в стиле ${style.name}`}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                    <p className="font-display text-[clamp(2rem,4vw,3rem)] leading-none text-milk">{style.name}</p>
                    <p className="mt-2 font-script text-[26px] text-gold-light">{style.title}</p>
                    <p className="mt-3 max-w-sm text-cream/85">{style.description}</p>
                    <p className="mt-4 text-[14px] text-gold-light/80">{items.length} украшений в этой гамме</p>
                  </div>
                </motion.div>

                <div>
                  <div className="grid gap-5 min-[480px]:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                      {items.slice(0, limit).map((p, i) => (
                        <motion.div
                          key={`${active}-${p.id}`}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: (i % 6) * 0.06, duration: 0.5 }}
                        >
                          <ProductCard product={p} dark />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  {items.length > limit && (
                    <div className="mt-8 text-center">
                      <button type="button" onClick={() => setLimit((n) => n + 6)} className="btn-ghost text-cream">
                        Показать ещё {Math.min(6, items.length - limit)}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
