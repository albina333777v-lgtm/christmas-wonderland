/*
 * Сцена с ёлкой: настоящая фотография интерьера + независимые слои света поверх неё.
 * Это НЕ 3D-модель — это фото, которое «оживает» за счёт слоёв:
 *   1) тёмная вуаль (комната в полумраке) → постепенно исчезает;
 *   2) первые редкие огоньки;
 *   3) гирлянды загораются ярусами снизу вверх;
 *   4) золотые блики на игрушках;
 *   5) звезда на верхушке;
 *   6) тёплое свечение заливает комнату.
 * Координаты огней заданы в процентах от фотографии, поэтому они всегда точно лежат на ёлке.
 */
import { useMemo } from 'react'
import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { HERO_IMAGE, img } from '../data/catalog'

// Геометрия ёлки на фото (в % от ширины/высоты кадра)
const TREE = { apexX: 48.6, apexY: 25, baseY: 73, baseCx: 50, baseHalf: 26.5 }

// Тайминги сцены, секунды
export const T = { firstLights: 0.7, garland: 1.7, garlandDur: 2.6, glints: 3.7, star: 4.5, room: 2.4, roomDur: 3.6, text: 5.0 }

// Простой детерминированный генератор случайных чисел — огни всегда на одних и тех же местах
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const coneAt = (y: number) => {
  const t = Math.max(0, (y - TREE.apexY) / (TREE.baseY - TREE.apexY))
  return { cx: TREE.apexX + (TREE.baseCx - TREE.apexX) * t, half: TREE.baseHalf * t }
}

interface Light {
  x: number
  y: number
  delay: number
  size: number
  tw: number
  td: number
  warm: boolean
}

function buildGarland(): Light[] {
  const r = rng(7)
  const lights: Light[] = []
  const rows = 8
  for (let k = 0; k < rows; k++) {
    const t = 0.13 + (k / (rows - 1)) * 0.82 // от верха к низу
    const yRow = TREE.apexY + t * (TREE.baseY - TREE.apexY)
    const { cx, half } = coneAt(yRow)
    const scallops = 1 + Math.floor(t * 2.4)
    const span = half * 1.84
    const n = Math.max(4, Math.round(span / 2.1))
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const x = cx - half * 0.92 + u * span
      const local = (u * scallops) % 1
      const sag = 1.1 + t * 1.6
      const y = yRow + Math.sin(local * Math.PI) * sag + (u - 0.5) * 2.2 + (r() - 0.5) * 0.6
      // снизу вверх: нижний ярус загорается первым, внутри яруса — слева направо
      const rowOrder = rows - 1 - k
      lights.push({
        x,
        y,
        delay: T.garland + (rowOrder / rows) * T.garlandDur + u * 0.35,
        size: 0.9 + r() * 0.5,
        tw: 1.8 + r() * 2.4,
        td: r() * 3,
        warm: r() > 0.18,
      })
    }
  }
  return lights
}

function buildScatter(count: number, seed: number, from: number, spread: number): Light[] {
  const r = rng(seed)
  return Array.from({ length: count }, () => {
    const y = TREE.apexY + 4 + r() * (TREE.baseY - TREE.apexY - 6)
    const { cx, half } = coneAt(y)
    return {
      x: cx + (r() * 2 - 1) * half * 0.85,
      y,
      delay: from + r() * spread,
      size: 0.8 + r() * 0.6,
      tw: 2 + r() * 2.5,
      td: r() * 3,
      warm: true,
    }
  })
}

function Bulb({ l, play }: { l: Light; play: boolean }) {
  return (
    <motion.span
      className="absolute"
      style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.size}%`, aspectRatio: '1' }}
      initial={{ opacity: 0, scale: 0.2 }}
      animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
      transition={{ delay: l.delay, duration: 0.5, ease: 'easeOut' }}
    >
      <span
        className="twinkle absolute inset-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={
          {
            '--tw': `${l.tw}s`,
            '--td': `${l.td}s`,
            background: l.warm
              ? 'radial-gradient(circle, #fffbe8 0 18%, #ffd98a 32%, rgba(255,170,70,.55) 55%, transparent 72%)'
              : 'radial-gradient(circle, #fff 0 18%, #ffe9c7 34%, rgba(255,220,180,.4) 55%, transparent 72%)',
            boxShadow: '0 0 8px 2px rgba(255,190,90,.35)',
          } as CSSProperties
        }
      />
    </motion.span>
  )
}

function Glint({ l, play }: { l: Light; play: boolean }) {
  return (
    <motion.span
      className="absolute"
      style={{ left: `${l.x}%`, top: `${l.y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={play ? { opacity: [0, 1, 0.7], scale: [0, 1.2, 1] } : { opacity: 0 }}
      transition={{ delay: l.delay, duration: 1.1, ease: 'easeOut' }}
    >
      <svg
        viewBox="0 0 24 24"
        className="twinkle absolute h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 sm:h-[18px] sm:w-[18px]"
        style={{ '--tw': `${l.tw + 1}s`, '--td': `${l.td}s`, filter: 'drop-shadow(0 0 5px rgba(255,214,140,.9))' } as CSSProperties}
      >
        <path d="M12 0c.6 7.6 3.2 10.6 12 12-8.8 1.4-11.4 4.4-12 12-.6-7.6-3.2-10.6-12-12C8.8 10.6 11.4 7.6 12 0z" fill="#fff4cf" />
      </svg>
    </motion.span>
  )
}

export default function ChristmasTreeScene({ play }: { play: boolean }) {
  const garland = useMemo(buildGarland, [])
  const first = useMemo(() => buildScatter(16, 31, T.firstLights, 1.2), [])
  const glints = useMemo(() => buildScatter(12, 97, T.glints, 0.9), [])

  return (
    <div className="relative h-full w-full" style={{ aspectRatio: '800 / 1249' }}>
      {/* Основная фотография */}
      <motion.img
        src={img(HERO_IMAGE, 1100)}
        srcSet={`${img(HERO_IMAGE, 700)} 700w, ${img(HERO_IMAGE, 1100)} 1100w, ${img(HERO_IMAGE, 1500)} 1500w`}
        sizes="(min-width: 1024px) 45vw, 100vw"
        alt="Гостиная с большой ёлкой: красные и золотые шары, бархатные банты, подарки и кресло у окна"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ filter: 'brightness(0.3) saturate(0.55)' }}
        animate={{ filter: play ? 'brightness(1.04) saturate(1.08)' : 'brightness(0.3) saturate(0.55)' }}
        transition={{ delay: T.room, duration: T.roomDur, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Тёплое свечение от ёлки — заливает комнату */}
      <motion.div
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{
          background: `radial-gradient(ellipse 46% 36% at ${TREE.baseCx}% 52%, rgba(255,170,80,.42), rgba(232,135,58,.12) 55%, transparent 75%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: T.garland + 0.6, duration: 3.4 }}
      />
      {/* Мягкий свет на полу и подарках */}
      <motion.div
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ background: 'radial-gradient(ellipse 50% 18% at 46% 84%, rgba(255,200,120,.9), transparent 70%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 0.9 : 0 }}
        transition={{ delay: T.room + 1, duration: 3 }}
      />

      {/* Огни */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {first.map((l, i) => (
          <Bulb key={`f${i}`} l={l} play={play} />
        ))}
        {garland.map((l, i) => (
          <Bulb key={`g${i}`} l={l} play={play} />
        ))}
        {glints.map((l, i) => (
          <Glint key={`s${i}`} l={l} play={play} />
        ))}

        {/* Звезда на верхушке */}
        <motion.div
          className="absolute"
          style={{ left: `${TREE.apexX}%`, top: `${TREE.apexY - 2.2}%` }}
          initial={{ opacity: 0, scale: 0.2, rotate: -40 }}
          animate={play ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ delay: T.star, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="absolute left-1/2 top-1/2 block h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-40 sm:w-40"
            style={{ background: 'radial-gradient(circle, rgba(255,226,150,.75), rgba(255,180,80,.25) 40%, transparent 70%)' }}
            initial={{ scale: 0.4 }}
            animate={play ? { scale: [0.4, 1.6, 1] } : {}}
            transition={{ delay: T.star, duration: 1.6 }}
          />
          <svg
            viewBox="0 0 100 100"
            className="relative block h-9 w-9 -translate-x-1/2 -translate-y-1/2 sm:h-12 sm:w-12"
            style={{ filter: 'drop-shadow(0 0 6px #ffe2a0) drop-shadow(0 0 16px rgba(255,170,70,.8))' }}
          >
            <defs>
              <linearGradient id="hero-star" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fffbe6" />
                <stop offset=".45" stopColor="#f1d27e" />
                <stop offset="1" stopColor="#b8862c" />
              </linearGradient>
            </defs>
            <path
              d="M50 2 L61 37 L98 38 L68 60 L79 96 L50 74 L21 96 L32 60 L2 38 L39 37 Z"
              fill="url(#hero-star)"
              stroke="#fff3c4"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}
