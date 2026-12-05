/* Обратный отсчёт до ближайшего 1 января 00:00 по Бишкеку (UTC+6). */
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Ornament, Parallax, Sparkle } from './Decor'

const OFFSET = 6 * 3600 * 1000 // Бишкек, UTC+6, без перехода на летнее время

/** Возвращает момент ближайшего Нового года и флаг «сегодня 1 января в Бишкеке». */
export function nextNewYear(now = Date.now()) {
  const local = new Date(now + OFFSET) // «часы Бишкека», читаем через UTC-методы
  const year = local.getUTCFullYear()
  const isNewYearDay = local.getUTCMonth() === 0 && local.getUTCDate() === 1
  const target = Date.UTC(year + 1, 0, 1) - OFFSET
  return { target, isNewYearDay, year: year + 1 }
}

const split = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

const plural = (n: number, forms: [string, string, string]) => {
  const a = n % 10
  const b = n % 100
  if (a === 1 && b !== 11) return forms[0]
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return forms[1]
  return forms[2]
}

function Unit({ value, label, pad = 2 }: { value: number; label: string; pad?: number }) {
  const text = String(value).padStart(pad, '0')
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative grid min-w-[2.4ch] place-items-center overflow-hidden rounded-[20px] px-2.5 py-2 sm:rounded-[26px] sm:px-5 sm:py-4"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))',
          boxShadow: 'inset 0 0 0 1px rgba(236,213,154,.28), inset 0 -20px 40px rgba(0,0,0,.25), 0 20px 40px -20px rgba(0,0,0,.6)',
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: '-60%', opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '60%', opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-metal block font-display text-[clamp(2rem,8vw,6.5rem)] leading-none tabular-nums"
            style={{ filter: 'drop-shadow(0 3px 0 #6e4f14) drop-shadow(0 0 18px rgba(255,200,110,.35))' }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 text-[13px] text-cream/70 sm:text-[15px]">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    // выравниваемся по началу секунды, чтобы цифры менялись ровно
    let iv: number | undefined
    const t = window.setTimeout(() => {
      setNow(Date.now())
      iv = window.setInterval(() => setNow(Date.now()), 1000)
    }, 1000 - (Date.now() % 1000))
    return () => {
      clearTimeout(t)
      if (iv) clearInterval(iv)
    }
  }, [])

  const { target, isNewYearDay, year } = nextNewYear(now)
  const t = split(target - now)

  return (
    <section id="countdown" className="velvet-pine relative overflow-hidden py-24 text-center text-milk sm:py-32" aria-labelledby="countdown-title">
      <Parallax speed={40} className="left-[3%] top-0">
        <div className="sway">
          <Ornament color="wine" size={76} string={70} />
        </div>
      </Parallax>
      <Parallax speed={55} className="right-[4%] top-0">
        <div className="sway" style={{ '--sw': '8.5s' } as CSSProperties}>
          <Ornament color="gold" size={64} gloss string={110} />
        </div>
      </Parallax>
      <Parallax speed={30} className="bottom-8 left-[10%] hidden md:block">
        <Ornament color="champagne" size={56} gloss string={0} />
      </Parallax>
      {Array.from({ length: 14 }, (_, i) => (
        <Sparkle
          key={i}
          size={6 + (i % 4) * 3}
          className="twinkle absolute text-gold-light/70"
          style={{ left: `${(i * 53) % 96}%`, top: `${(i * 29) % 90}%`, '--td': `${(i * 0.43) % 3}s`, '--tw': `${2 + (i % 3)}s` } as CSSProperties}
        />
      ))}

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <motion.h2
          id="countdown-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display text-[clamp(1.9rem,4.4vw,3.4rem)] leading-tight"
        >
          {isNewYearDay ? `С Новым ${year - 1} годом!` : 'До новогоднего волшебства осталось…'}
        </motion.h2>

        <div className="mt-12 flex items-start justify-center gap-2 sm:gap-6" role="timer" aria-live="off">
          <Unit value={t.d} label={plural(t.d, ['день', 'дня', 'дней'])} pad={t.d >= 100 ? 3 : 2} />
          <Colon />
          <Unit value={t.h} label={plural(t.h, ['час', 'часа', 'часов'])} />
          <Colon />
          <Unit value={t.m} label={plural(t.m, ['минута', 'минуты', 'минут'])} />
          <Colon />
          <Unit value={t.s} label={plural(t.s, ['секунда', 'секунды', 'секунд'])} />
        </div>
        <p className="sr-only">
          До 1 января {year}: {t.d} дн., {t.h} ч., {t.m} мин.
        </p>

        <p className="mx-auto mt-12 max-w-xl text-lg text-cream/85">
          {isNewYearDay
            ? 'Праздник уже наступил — а впереди новый отсчёт до следующего волшебства.'
            : 'Самое время наполнить дом праздничным настроением.'}
        </p>
        <a href="#catalog" className="btn-gold mt-8">
          Выбрать украшения
        </a>
        <p className="mt-6 text-[13px] text-cream/45">Время — по Бишкеку (UTC+6)</p>
      </div>
    </section>
  )
}

function Colon() {
  return (
    <span aria-hidden className="mt-[0.3em] hidden font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-gold/60 sm:block">
      :
    </span>
  )
}
