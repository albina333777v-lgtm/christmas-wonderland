import { SHOP } from '../data/catalog'
import { WhatsAppIcon } from './SocialIcons'

const TEXT = encodeURIComponent('Здравствуйте! Хочу заказать новогодние украшения в Christmas Wonderland.')

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SHOP.whatsapp}?text=${TEXT}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className="group fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
    >
      {/* мягкое золотое свечение */}
      <span className="absolute inset-0 animate-[wa-glow_4s_ease-in-out_infinite] rounded-full bg-gold/40 blur-xl" />
      <span
        className="relative grid h-[70px] w-[70px] animate-[wa-sway_6s_ease-in-out_infinite] place-items-center rounded-full text-milk transition-transform duration-500 group-hover:scale-110 sm:h-[78px] sm:w-[78px]"
        style={{
          background: 'radial-gradient(circle at 35% 30%, #2f7a55, #163a2b 70%)',
          boxShadow: '0 0 0 2px #c9a24a, 0 0 0 5px rgba(201,162,74,.25), 0 14px 30px -10px rgba(0,0,0,.6)',
        }}
      >
        <span className="flex flex-col items-center gap-0.5">
          <WhatsAppIcon width={26} height={26} />
          <span className="text-[11px] font-medium tracking-wide text-gold-light">Написать</span>
        </span>
      </span>
    </a>
  )
}
