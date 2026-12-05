import { useRef } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'
import { formatPrice, img } from '../data/catalog'
import type { Product } from '../data/catalog'
import { useShop } from '../store/context'
import { flyToCart } from '../lib/fly'

export default function ProductCard({ product, dark = false }: { product: Product; dark?: boolean }) {
  const { addProduct, toggleFavorite, favorites, openModal } = useShop()
  const imgRef = useRef<HTMLImageElement>(null)
  const fav = favorites.includes(product.id)

  const add = () => {
    flyToCart(imgRef.current, img(product.image, 200, 200))
    addProduct(product.id)
  }

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 ${
        dark
          ? 'bg-white/[0.06] ring-1 ring-gold/25 hover:shadow-[0_24px_60px_-20px_rgba(236,213,154,.45)] hover:ring-gold/60'
          : 'gold-ring bg-white shadow-[0_14px_40px_-24px_rgba(67,11,22,.35)] hover:shadow-[0_28px_60px_-24px_rgba(201,162,74,.75),0_0_0_1px_rgba(201,162,74,.6)]'
      }`}
    >
      <button
        type="button"
        onClick={() => openModal({ type: 'product', id: product.id })}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-cream"
        aria-label={`Подробнее: ${product.name}`}
      >
        <img
          ref={imgRef}
          src={img(product.image, 600, 750)}
          srcSet={`${img(product.image, 400, 500)} 400w, ${img(product.image, 600, 750)} 600w, ${img(product.image, 800, 1000)} 800w`}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 80vw"
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-milk/90 px-3 py-1 text-[12px] font-medium text-wine-deep shadow-sm backdrop-blur">
            {product.badge}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-pressed={fav}
        aria-label={fav ? 'Убрать из избранного' : 'Добавить в избранное'}
        className="absolute right-3.5 top-3.5 grid h-11 w-11 place-items-center rounded-full bg-milk/85 text-wine shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-milk"
      >
        <Heart size={19} strokeWidth={1.7} className={`transition-all duration-300 ${fav ? 'scale-110 fill-wine' : ''}`} />
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className={`font-display text-[19px] leading-snug ${dark ? 'text-milk' : 'text-wine-deep'}`}>
          <button type="button" onClick={() => openModal({ type: 'product', id: product.id })} className="text-left hover:underline decoration-gold/60 underline-offset-4">
            {product.name}
          </button>
        </h3>
        <p className={`mt-2 line-clamp-2 text-[14.5px] leading-relaxed ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>{product.short}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className={`font-display text-[20px] ${dark ? 'text-gold-light' : 'text-ink'}`}>{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={add}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-wine/25 px-4 text-[14px] font-medium text-wine transition-all duration-400 group-hover:border-wine group-hover:bg-wine group-hover:text-milk group-hover:shadow-[0_8px_22px_-8px_rgba(107,20,36,.7)] hover:!bg-[#84192d] data-[dark=true]:border-gold/40 data-[dark=true]:text-gold-light"
            data-dark={dark}
          >
            <ShoppingBag size={16} strokeWidth={1.8} />В корзину
          </button>
        </div>
      </div>
    </article>
  )
}
