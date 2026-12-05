/*
 * Объёмная надпись-инсталляция: буквы «выдавлены» из золота многослойной тенью,
 * над каждым словом провисает гирлянда — лампочки загораются по очереди вдоль букв.
 */
import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Ornament, Parallax, FirSprig } from './Decor'

const TEXT = 'Пусть в каждом уголке вашего дома живёт новогоднее волшебство'

// «Выдавливание» буквы: светлый блик сверху, 6 слоёв тени уходят вниз-вправо, мягкая тень на стене
// Размеры тени в em — объём выглядит одинаково и на телефоне, и на большом экране
const extrude =
  '-0.0125em -0.0125em 0 #fff1c4, 0.0125em 0.0125em 0 #b98d34, 0.025em 0.025em 0 #a67c2a, 0.0375em 0.0375em 0 #936b22, 0.05em 0.05em 0 #7f5a1b, 0.0625em 0.0625em 0 #6b4a15, 0.1em 0.15em 0.2em rgba(67,11,22,.25)'
const lit = `${extrude}, 0 0 0.28em rgba(240,170,70,.55)`
// тот же набор слоёв (8 шт.), чтобы анимация плавно перетекала из «выключено» во «включено»
const dim =
  '-0.0125em -0.0125em 0 rgba(255,241,196,0), 0.0125em 0.0125em 0 #e3d6b8, 0.025em 0.025em 0 #dccfb0, 0.0375em 0.0375em 0 #d5c7a6, 0.05em 0.05em 0 rgba(127,90,27,0), 0.0625em 0.0625em 0 rgba(107,74,21,0), 0.1em 0.15em 0.2em rgba(67,11,22,.06), 0 0 0.28em rgba(240,170,70,0)'

const STEP = 0.055

function Word({ word, start }: { word: string; start: number }) {
  const letters = [...word]
  const n = letters.length
  // гирлянда: провисает между буквами, лампочка — в нижней точке под каждой буквой
  const d = letters.map((_, i) => `Q ${((i + 0.5) / n) * 100} 100 ${((i + 1) / n) * 100} 10`).join(' ')
  return (
    <span className="relative mx-[0.16em] inline-block whitespace-nowrap">
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute left-0 top-[-0.36em] h-[0.3em] w-full overflow-visible"
        variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }}
      >
        <motion.path
          d={`M 0 10 ${d}`}
          fill="none"
          stroke="#8f6b22"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { delay: start * STEP, duration: n * STEP + 0.3 } } }}
        />
      </motion.svg>
      {letters.map((ch, i) => {
        const delay = (start + i) * STEP + 0.25
        return (
          <span key={i} className="relative inline-block">
            {/* лампочка */}
            <motion.span
              aria-hidden
              className="absolute left-1/2 top-[-0.1em] h-[0.13em] w-[0.13em] -translate-x-1/2 -translate-y-1/2 rounded-full"
              variants={{
                off: { opacity: 0.25, scale: 0.6, backgroundColor: '#8f6b22', boxShadow: '0 0 0 rgba(0,0,0,0)' },
                on: {
                  opacity: 1,
                  scale: 1,
                  backgroundColor: '#fff1c4',
                  boxShadow: '0 0 6px 2px rgba(255,200,110,.9), 0 0 16px 4px rgba(232,135,58,.45)',
                  transition: { delay, duration: 0.35 },
                },
              }}
            >
              <span className="twinkle absolute inset-0 rounded-full" style={{ '--td': `${(i * 0.37) % 2}s` } as CSSProperties} />
            </motion.span>
            <motion.span
              className="inline-block"
              variants={{
                off: { color: '#ece2cc', textShadow: dim },
                on: { color: '#d7aa4c', textShadow: lit, transition: { delay: delay + 0.05, duration: 0.6 } },
              }}
            >
              {ch}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}

export default function InspirationQuote() {
  const words = TEXT.split(' ')
  // номер первой буквы каждого слова — от него считается задержка огоньков
  const starts = words.map((_, i) => words.slice(0, i).join('').length)
  return (
    <section id="quote" className="paper relative overflow-hidden py-28 sm:py-36">
      {/* Шары, свисающие с потолка секции */}
      <Parallax speed={30} className="left-[4%] top-0 hidden sm:block">
        <div className="sway" style={{ '--sw': '8s' } as CSSProperties}>
          <Ornament color="wine" size={92} string={110} />
        </div>
      </Parallax>
      <Parallax speed={50} className="left-[12%] top-0 hidden md:block">
        <div className="sway" style={{ '--sw': '9.5s' } as CSSProperties}>
          <Ornament color="gold" size={58} gloss string={40} />
        </div>
      </Parallax>
      <Parallax speed={40} className="right-[5%] top-0 hidden sm:block">
        <div className="sway" style={{ '--sw': '7.5s' } as CSSProperties}>
          <Ornament color="pine" size={84} string={80} />
        </div>
      </Parallax>
      <Parallax speed={20} className="bottom-6 right-[16%] hidden w-52 text-gold/40 md:block">
        <FirSprig />
      </Parallax>

      <motion.h2
        initial="off"
        whileInView="on"
        viewport={{ once: true, amount: 0.5 }}
        className="relative mx-auto max-w-[1180px] px-5 text-center font-display text-[clamp(2.1rem,5.8vw,5rem)] leading-[1.45] sm:px-8"
        aria-label={TEXT}
      >
        <span aria-hidden>
          {words.map((w, i) => (
            <Word key={i} word={w} start={starts[i]} />
          ))}
        </span>
      </motion.h2>
    </section>
  )
}
