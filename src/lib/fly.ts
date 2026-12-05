/** Анимация «товар летит в корзину»: копия фото уменьшается и улетает к иконке корзины. */
export function flyToCart(from: Element | null, src: string) {
  if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.getElementById('cart-button')
  if (!target) return
  const a = from.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  const size = Math.min(a.width, 120)
  const el = document.createElement('img')
  el.src = src
  el.alt = ''
  Object.assign(el.style, {
    position: 'fixed',
    left: `${a.left + a.width / 2 - size / 2}px`,
    top: `${a.top + a.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    objectFit: 'cover',
    borderRadius: '999px',
    zIndex: '9997',
    pointerEvents: 'none',
    boxShadow: '0 0 0 2px #c9a24a, 0 10px 30px rgba(201,162,74,.6)',
  })
  document.body.appendChild(el)
  const dx = b.left + b.width / 2 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  el.animate(
    [
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 80}px) scale(.55)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4 },
    ],
    { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' },
  ).onfinish = () => el.remove()
}
