import { motion } from 'framer-motion'
import { Gift, Heart, Sparkles, Truck } from 'lucide-react'

const ITEMS = [
  { icon: Sparkles, title: 'Уникальный праздничный ассортимент', text: 'Украшения, которых нет в обычных магазинах.' },
  { icon: Gift, title: 'Красивая упаковка каждого заказа', text: 'Коробка, лента и открытка — бесплатно.' },
  { icon: Truck, title: 'Доставка по Бишкеку', text: 'Привезём в удобный день и время.' },
  { icon: Heart, title: 'Забота о каждой детали', text: 'Поможем подобрать украшения под ваш интерьер.' },
]

export default function Advantages() {
  return (
    <section className="paper border-y border-gold/20 py-16 sm:py-20" aria-label="Почему выбирают нас">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-8">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.7 }}
            className="flex items-start gap-4"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep text-milk shadow-[0_8px_20px_-8px_rgba(201,162,74,.9),inset_0_1px_0_rgba(255,255,255,.6)]">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <div>
              <h3 className="font-display text-[18px] leading-snug text-wine-deep">{title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
