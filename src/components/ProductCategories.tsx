import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { categories, img, products } from '../data/catalog'
import type { Category, CategoryId, Product } from '../data/catalog'
import ProductCard from './ProductCard'
import { Ornament, Parallax, SectionTitle, Sparkle } from './Decor'

type Sort = 'default' | 'asc' | 'desc'

/** Горизонтальная лента карточек со стрелками (3 карточки на компьютере, 2 на планшете, 1 на телефоне). */
function Carousel({ category, items }: { category: Category; items: Product[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }
  useEffect(() => {
    update()
    track.current?.scrollTo({ left: 0 })
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [items])

  const scroll = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const step = card ? card.offsetWidth + 24 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const arrow =
    'grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-white text-wine-deep shadow-[0_8px_20px_-12px_rgba(67,11,22,.5)] transition-all duration-300 hover:border-gold hover:bg-gold hover:text-wine-deep disabled:pointer-events-none disabled:opacity-30'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 first:mt-0"
      aria-labelledby={`cat-${category.id}`}
      role="region"
    >
      <div className="mb-6 flex items-end justify-between gap-6 border-b border-gold/25 pb-5">
        <div className="flex items-center gap-4">
          <img
            src={img(category.image, 120, 120)}
            alt=""
            loading="lazy"
            className="hidden h-14 w-14 rounded-full object-cover ring-2 ring-gold/60 ring-offset-2 ring-offset-milk sm:block"
          />
          <div>
            <h3 id={`cat-${category.id}`} className="font-display text-[26px] leading-tight text-wine-deep sm:text-[30px]">
              {category.name}
            </h3>
            <p className="mt-1 text-[14.5px] text-ink-soft">
              {category.tagline} · {items.length} {plural(items.length)}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <button type="button" className={arrow} onClick={() => scroll(-1)} disabled={edge.start} aria-label={`Назад: ${category.name}`}>
            <ChevronLeft size={20} strokeWidth={1.6} />
          </button>
          <button type="button" className={arrow} onClick={() => scroll(1)} disabled={edge.end} aria-label={`Вперёд: ${category.name}`}>
            <ChevronRight size={20} strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-6 pt-3 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {items.map((p) => (
          <div
            key={p.id}
            data-card
            className="w-[78%] shrink-0 snap-start min-[480px]:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </motion.div>
  )
}

const plural = (n: number) => {
  const a = n % 10
  const b = n % 100
  if (a === 1 && b !== 11) return 'товар'
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return 'товара'
  return 'товаров'
}

export default function ProductCategories() {
  const [active, setActive] = useState<CategoryId | 'all'>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('default')

  const q = query.trim().toLowerCase()
  const groups = useMemo(() => {
    return categories
      .filter((c) => active === 'all' || c.id === active)
      .map((c) => {
        let items = products.filter(
          (p) => p.category === c.id && (!q || p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)),
        )
        if (sort !== 'default') items = [...items].sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price))
        return { c, items }
      })
      .filter((g) => g.items.length > 0)
  }, [active, q, sort])

  const total = groups.reduce((n, g) => n + g.items.length, 0)
  const reset = () => {
    setActive('all')
    setQuery('')
    setSort('default')
  }

  const pickCategory = (id: CategoryId) => {
    setActive((a) => (a === id ? 'all' : id))
    setTimeout(() => document.getElementById('catalog-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  return (
    <section id="catalog" className="paper relative scroll-mt-16 overflow-hidden pb-28 pt-24 sm:pt-32">
      {/* Декор по краям */}
      <Parallax speed={80} className="-left-6 top-40 hidden opacity-90 lg:block">
        <Ornament color="pine" size={110} string={0} />
      </Parallax>
      <Parallax speed={50} className="right-[-18px] top-[38%] hidden lg:block">
        <Ornament color="wine" size={120} string={0} />
      </Parallax>
      <Parallax speed={70} className="left-[-26px] top-[70%] hidden lg:block">
        <Ornament color="gold" size={90} gloss string={0} />
      </Parallax>
      <Parallax speed={40} className="right-[3%] top-20 hidden text-gold xl:block">
        <Sparkle size={22} className="twinkle" />
      </Parallax>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle title="Создайте своё новогоднее волшебство" subtitle="Всё, что нужно для самого красивого праздника." />

        {/* Категории */}
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0">
          {categories.map((c, i) => {
            const on = active === c.id
            return (
              <motion.button
                key={c.id}
                type="button"
                onClick={() => pickCategory(c.id)}
                aria-pressed={on}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.7 }}
                className={`group relative aspect-[4/5] w-[42%] shrink-0 snap-start overflow-hidden rounded-[20px] text-left transition-all duration-500 sm:aspect-[5/6] sm:w-auto ${
                  on ? 'ring-2 ring-gold ring-offset-4 ring-offset-milk' : 'ring-1 ring-gold/20'
                }`}
              >
                <img
                  src={img(c.image, 500, 600)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1c0a0d]/90 via-[#1c0a0d]/25 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block font-display text-[17px] leading-tight text-milk sm:text-[20px]">{c.name}</span>
                  <span className="mt-1 hidden text-[13px] text-cream/75 sm:block">{c.tagline}</span>
                </span>
                {on && (
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gold text-wine-deep">
                    <Sparkle size={12} />
                  </span>
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Панель поиска и сортировки */}
        <div
          id="catalog-results"
          className="z-20 -mx-5 sm:sticky sm:top-[72px] mt-12 scroll-mt-24 border-y border-gold/20 bg-milk/90 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:border sm:px-3 sm:shadow-[0_10px_30px_-20px_rgba(67,11,22,.4)]"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Поиск по названию</span>
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-deep" />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти: шар, венок, гирлянда…"
                className="h-12 w-full rounded-full border border-gold/30 bg-white pl-11 pr-10 text-[15px] outline-none transition placeholder:text-ink-soft/60 focus:border-gold focus:ring-4 focus:ring-gold/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-cream"
                  aria-label="Очистить поиск"
                >
                  <X size={16} />
                </button>
              )}
            </label>
            <div className="flex gap-3">
              <label className="relative flex-1 sm:flex-none">
                <span className="sr-only">Категория</span>
                <select
                  value={active}
                  onChange={(e) => setActive(e.target.value as CategoryId | 'all')}
                  className="h-12 w-full appearance-none rounded-full border border-gold/30 bg-white pl-5 pr-10 text-[15px] outline-none focus:border-gold sm:w-[220px]"
                >
                  <option value="all">Все категории</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronRight size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-gold-deep" />
              </label>
              <label className="relative flex-1 sm:flex-none">
                <span className="sr-only">Сортировка</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-12 w-full appearance-none rounded-full border border-gold/30 bg-white pl-5 pr-10 text-[15px] outline-none focus:border-gold sm:w-[200px]"
                >
                  <option value="default">Популярные</option>
                  <option value="asc">Сначала дешевле</option>
                  <option value="desc">Сначала дороже</option>
                </select>
                <ChevronRight size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-gold-deep" />
              </label>
            </div>
          </div>
        </div>

        <p className="mt-6 text-[14px] text-ink-soft" aria-live="polite">
          {total > 0 ? `Показано ${total} ${plural(total)}` : ''}
          {(active !== 'all' || q || sort !== 'default') && total > 0 && (
            <button type="button" onClick={reset} className="ml-3 text-wine underline decoration-gold/60 underline-offset-4 hover:text-wine-deep">
              Сбросить фильтры
            </button>
          )}
        </p>

        <div className="mt-8">
          <AnimatePresence mode="popLayout">
            {groups.map((g) => (
              <Carousel key={`${g.c.id}-${sort}-${q}`} category={g.c} items={g.items} />
            ))}
          </AnimatePresence>
          {total === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-md py-16 text-center">
              <Ornament color="gold" size={64} gloss string={30} className="mx-auto" />
              <p className="mt-6 font-display text-2xl text-wine-deep">По запросу «{query}» ничего не нашлось</p>
              <p className="mt-3 text-ink-soft">Проверьте написание или посмотрите все категории.</p>
              <button type="button" onClick={reset} className="btn-wine mt-7">
                Показать все товары
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
