/* «Пусть ваш дом станет частью сказки» — интерьеры: фото открывается крупно, кнопка собирает товары из композиции. */
import { motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { img, interiors } from '../data/catalog'
import { useShop } from '../store/context'
import { FirSprig, Ornament, Parallax, SectionTitle } from './Decor'

// Разная высота карточек — живая «журнальная» раскладка
const shapes = ['lg:aspect-[4/5]', 'lg:aspect-[4/3.6]', 'lg:aspect-[4/3.6]', 'lg:aspect-[4/5]']

export default function InspirationGallery() {
  const { openModal } = useShop()
  return (
    <section id="inspiration" className="paper relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Parallax speed={50} className="right-[4%] top-0 hidden md:block">
        <div className="sway">
          <Ornament color="gold" size={70} gloss string={90} />
        </div>
      </Parallax>
      <Parallax speed={30} className="-left-6 top-1/2 hidden w-60 text-pine/25 lg:block">
        <FirSprig />
      </Parallax>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle
          title="Пусть ваш дом станет частью сказки"
          subtitle="Вдохновляйтесь готовыми интерьерами и создавайте собственную новогоднюю историю."
        />

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {interiors.map((it, i) => (
            <motion.figure
              key={it.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={i % 2 === 1 ? 'md:mt-24' : ''}
            >
              <button
                type="button"
                onClick={() => openModal({ type: 'photo', src: img(it.image, 1800), alt: `${it.name} — ${it.caption}` })}
                className={`group relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] shadow-[0_30px_70px_-35px_rgba(67,11,22,.6)] ring-1 ring-gold/30 ${shapes[i]}`}
                aria-label={`Открыть фото: ${it.name}`}
              >
                <img
                  src={img(it.image, 1000)}
                  srcSet={`${img(it.image, 700)} 700w, ${img(it.image, 1000)} 1000w, ${img(it.image, 1400)} 1400w`}
                  sizes="(min-width: 768px) 46vw, 92vw"
                  alt={it.caption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                />
                <span className="absolute inset-3 rounded-[20px] border border-gold-light/0 transition-all duration-700 group-hover:border-gold-light/60" />
                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-milk/85 text-wine-deep opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  <Maximize2 size={18} />
                </span>
              </button>
              <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-display text-[26px] text-wine-deep sm:text-[30px]">{it.name}</p>
                  <p className="mt-1 text-ink-soft">{it.caption}</p>
                </div>
                <button type="button" onClick={() => openModal({ type: 'look', id: it.id })} className="btn-wine">
                  Повторить оформление
                </button>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
