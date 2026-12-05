import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ChristmasTreeScene, { T } from './ChristmasTreeScene'
import { HERO_IMAGE, img } from '../data/catalog'

export default function HeroSection() {
  const reduce = useReducedMotion()
  const [play, setPlay] = useState(false)

  // Запускаем сцену, когда фото загрузилось (или сразу — если пользователь отключил анимации)
  useEffect(() => {
    const im = new Image()
    im.src = img(HERO_IMAGE, 1100)
    const go = () => setPlay(true)
    if (im.complete) go()
    else {
      im.onload = go
      im.onerror = go
    }
    const fallback = setTimeout(go, 2500)
    return () => clearTimeout(fallback)
  }, [])

  const d = reduce ? 0 : T.text
  const rise = (extra: number) => ({
    initial: { opacity: 0, y: 26, filter: 'blur(6px)' },
    animate: play ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { delay: d + extra, duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-[#111a15]" aria-label="Главная сцена">
      {/* Размытая копия фото — продолжает комнату за пределами кадра */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 scale-125 bg-cover bg-center"
        style={{ backgroundImage: `url(${img(HERO_IMAGE, 400)})`, filter: 'blur(40px)' }}
        initial={{ opacity: 0.25 }}
        animate={{ opacity: play ? 0.75 : 0.25 }}
        transition={{ delay: T.room, duration: T.roomDur }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d1410] via-[#0d1410]/80 to-transparent" />

      {/* Фото-сцена */}
      <div className="absolute inset-x-0 top-0 flex justify-center lg:inset-y-0 lg:left-auto lg:right-[3vw] lg:justify-end xl:right-[6vw]">
        <div className="hero-mask relative h-auto w-full max-w-[560px] lg:h-full lg:w-auto lg:max-w-none">
          <ChristmasTreeScene play={play} />
        </div>
      </div>

      {/* Тёмный градиент снизу — для читаемости текста на телефоне */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0d1410] via-[#0d1410]/85 to-transparent lg:hidden" />

      {/* Текст */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1320px] items-end px-5 pb-20 pt-28 sm:px-8 lg:items-center lg:pb-0">
        <div className="max-w-[560px]">
          <motion.p {...rise(0)} className="mb-5 font-script text-[26px] text-gold-light/90 sm:text-[30px]">
            Christmas Wonderland
          </motion.p>
          <motion.h1
            {...rise(0.15)}
            className="font-display text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[1.02] text-milk"
            style={{ textShadow: '0 0 40px rgba(255,190,100,.25), 0 2px 20px rgba(0,0,0,.4)' }}
          >
            Волшебство начинается с деталей
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-cream/80 sm:text-lg">
            Создайте атмосферу праздника, в которую захочется возвращаться каждый год.
          </motion.p>
          <motion.div {...rise(0.55)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#catalog" className="btn-gold">
              Выбрать украшения
            </a>
            <a href="#gift-sets" className="btn-ghost text-cream">
              Подарочные наборы
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#quote"
        aria-label="Прокрутить вниз"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-gold-light/70 hover:text-gold-light lg:block"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1, y: [0, 6, 0] } : {}}
        transition={{ opacity: { delay: d + 1.2, duration: 1 }, y: { delay: d + 1.2, duration: 2.4, repeat: Infinity } }}
      >
        <ChevronDown size={28} strokeWidth={1.2} />
      </motion.a>
    </section>
  )
}
