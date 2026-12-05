/*
 * Курсор-звезда со шлейфом золотых блёсток.
 * Работает только на устройствах с мышью; на телефонах и планшетах — обычное касание.
 * Блёстки рисуются на одном canvas (а не сотнями div) — так страница не тормозит.
 */
import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  r: number
  hue: number
}

export default function StarCursor() {
  const starRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const star = starRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    document.documentElement.classList.add('cw-cursor')
    star.style.opacity = '0'

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const parts: Particle[] = []
    let x = -100
    let y = -100
    let lx = x
    let ly = y
    let raf = 0
    let running = false
    let hover = false

    const spawn = (n: number, burst = false) => {
      for (let i = 0; i < n && parts.length < 70; i++) {
        const a = Math.random() * Math.PI * 2
        const s = burst ? 0.6 + Math.random() * 1.6 : Math.random() * 0.35
        parts.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s + (burst ? 0 : 0.25),
          life: 0,
          max: 38 + Math.random() * 30,
          r: 0.8 + Math.random() * 1.8,
          hue: 38 + Math.random() * 14,
        })
      }
    }

    const drawSpark = (p: Particle, alpha: number) => {
      const r = p.r * (1 - p.life / p.max) + 0.4
      ctx.fillStyle = `hsla(${p.hue}, 85%, ${68 + Math.random() * 12}%, ${alpha})`
      if (p.r > 2) {
        // крупные — крестиком-звёздочкой
        ctx.beginPath()
        ctx.moveTo(p.x, p.y - r * 2)
        ctx.lineTo(p.x + r * 0.5, p.y)
        ctx.lineTo(p.x, p.y + r * 2)
        ctx.lineTo(p.x - r * 0.5, p.y)
        ctx.closePath()
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life++
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.97
        p.vy = p.vy * 0.97 + 0.012
        if (p.life >= p.max) {
          parts.splice(i, 1)
          continue
        }
        drawSpark(p, Math.sin((p.life / p.max) * Math.PI) * 0.9)
      }
      if (parts.length) raf = requestAnimationFrame(tick)
      else running = false
    }
    const kick = () => {
      if (!running && !reduce) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      star.style.opacity = '1'
      star.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const dist = Math.hypot(x - lx, y - ly)
      if (dist > 14) {
        spawn(dist > 60 ? 2 : 1)
        // изредка — маленькая искорка
        if (Math.random() < 0.04) spawn(5, true)
        lx = x
        ly = y
        kick()
      }
      const el = e.target as Element | null
      const isHover = !!el?.closest?.('a, button, [role="button"], input, select, textarea, label')
      if (isHover !== hover) {
        hover = isHover
        star.dataset.hover = String(hover)
      }
    }
    const down = () => {
      spawn(10, true)
      kick()
    }
    const leave = () => (star.style.opacity = '0')

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    document.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('cw-cursor')
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[9998] h-full w-full" />
      <div
        ref={starRef}
        aria-hidden
        className="group pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-300"
        style={{ willChange: 'transform' }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            className="block transition-transform duration-300 ease-out group-data-[hover=true]:scale-[1.55] group-data-[hover=true]:rotate-45"
            style={{ filter: 'drop-shadow(0 0 4px rgba(255,214,130,.9)) drop-shadow(0 0 10px rgba(232,135,58,.45))' }}
          >
            <defs>
              <linearGradient id="cw-star" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff6d6" />
                <stop offset=".5" stopColor="#e6c26c" />
                <stop offset="1" stopColor="#a87d26" />
              </linearGradient>
            </defs>
            <path d="M12 0c.8 7.2 4 10.4 12 12-8 1.6-11.2 4.8-12 12-.8-7.2-4-10.4-12-12C8 10.4 11.2 7.2 12 0z" fill="url(#cw-star)" />
          </svg>
        </div>
      </div>
    </>
  )
}
