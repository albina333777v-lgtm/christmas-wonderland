/* Декоративные элементы: ёлочные шары, звёздочки, веточки ели, параллакс-обёртка. */
import { useId, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const PALETTE = {
  pine: { base: '#1f4a37', light: '#4f8a6c', dark: '#0b1f16' },
  wine: { base: '#7a1426', light: '#c04a5c', dark: '#2e0710' },
  gold: { base: '#c9a24a', light: '#fff1c2', dark: '#6e4f14' },
  champagne: { base: '#e6d3ad', light: '#ffffff', dark: '#a08a5d' },
}

export type OrnamentColor = keyof typeof PALETTE

/** Реалистичный ёлочный шар на SVG: матовый или с глянцевым бликом. */
export function Ornament({
  color = 'gold',
  size = 80,
  gloss = false,
  string = 60,
  className = '',
  style,
}: {
  color?: OrnamentColor
  size?: number
  gloss?: boolean
  string?: number
  className?: string
  style?: CSSProperties
}) {
  const id = useId().replace(/:/g, '')
  const c = PALETTE[color]
  const h = 100 + string
  return (
    <svg
      aria-hidden
      viewBox={`0 ${-string} 100 ${h}`}
      width={size}
      height={(size * h) / 100}
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id={`b${id}`} cx="35%" cy="58%" r="70%">
          <stop offset="0%" stopColor={c.light} stopOpacity={gloss ? 0.95 : 0.55} />
          <stop offset="38%" stopColor={c.base} />
          <stop offset="100%" stopColor={c.dark} />
        </radialGradient>
        <linearGradient id={`c${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#7a5a1c" />
          <stop offset=".5" stopColor="#f2dc9c" />
          <stop offset="1" stopColor="#7a5a1c" />
        </linearGradient>
        <radialGradient id={`s${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {string > 0 && <line x1="50" x2="50" y1={-string} y2="12" stroke="#b8923e" strokeWidth="0.8" />}
      <path d="M44 10 Q50 2 56 10" fill="none" stroke="#b8923e" strokeWidth="1.6" />
      <rect x="41" y="10" width="18" height="9" rx="2" fill={`url(#c${id})`} />
      <circle cx="50" cy="60" r="41" fill={`url(#b${id})`} />
      {gloss ? (
        <>
          <ellipse cx="36" cy="44" rx="11" ry="7" fill="#fff" opacity=".55" transform="rotate(-35 36 44)" />
          <circle cx="30" cy="52" r="2.2" fill="#fff" opacity=".8" />
        </>
      ) : (
        <ellipse cx="38" cy="46" rx="16" ry="11" fill="#fff" opacity=".12" transform="rotate(-35 38 46)" />
      )}
      <ellipse cx="50" cy="96" rx="30" ry="5" fill={`url(#s${id})`} opacity=".4" />
    </svg>
  )
}

/** Четырёхконечная звезда (как у курсора). */
export function Sparkle({ size = 14, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} className={className} style={style}>
      <path d="M12 0c.8 7.2 4 10.4 12 12-8 1.6-11.2 4.8-12 12-.8-7.2-4-10.4-12-12C8 10.4 11.2 7.2 12 0z" fill="currentColor" />
    </svg>
  )
}

/** Веточка ели — тонкий рисунок золотой линией. */
export function FirSprig({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const needles = Array.from({ length: 11 }, (_, i) => i)
  return (
    <svg aria-hidden viewBox="0 0 200 60" className={className} style={style} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M4 40 C60 30 120 26 196 14" strokeWidth="1.4" />
      {needles.map((i) => {
        const x = 18 + i * 16
        const y = 40 - (i * 26) / 11
        return (
          <g key={i} strokeWidth="1">
            <path d={`M${x} ${y} l12 -14`} />
            <path d={`M${x} ${y} l14 8`} />
          </g>
        )
      })}
    </svg>
  )
}

/** Обёртка с лёгким параллаксом при прокрутке. */
export function Parallax({
  children,
  speed = 60,
  className = '',
  style,
}: {
  children: ReactNode
  speed?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed, -speed])
  return (
    <motion.div ref={ref} aria-hidden className={`pointer-events-none absolute ${className}`} style={{ ...style, y }}>
      {children}
    </motion.div>
  )
}

/** Заголовок секции: крупная антиква + небольшой рукописный росчерк-подпись. */
export function SectionTitle({
  title,
  subtitle,
  dark = false,
  align = 'center',
}: {
  title: string
  subtitle?: string
  dark?: boolean
  align?: 'center' | 'left'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}
    >
      <div className={`mb-5 flex items-center gap-3 text-gold ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
        <Sparkle size={12} />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
      </div>
      <h2
        className={`font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.08] ${dark ? 'text-milk' : 'text-wine-deep'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-[17px] leading-relaxed ${dark ? 'text-cream/75' : 'text-ink-soft'}`}>{subtitle}</p>
      )}
    </motion.div>
  )
}
