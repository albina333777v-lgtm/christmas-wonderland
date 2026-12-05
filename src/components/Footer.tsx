import { Clock, MapPin, Phone } from 'lucide-react'
import { SHOP } from '../data/catalog'
import { useShop } from '../store/context'
import { FirSprig, Ornament, Sparkle } from './Decor'
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons'

export default function Footer() {
  const { openModal } = useShop()
  const link = 'text-cream/75 transition-colors hover:text-gold-light'
  return (
    <footer id="contacts" className="velvet-pine relative scroll-mt-16 overflow-hidden pb-28 pt-20 text-milk sm:pb-16">
      <FirSprig className="pointer-events-none absolute -right-10 top-10 w-72 text-gold/20" />
      <Ornament color="wine" size={70} string={0} className="pointer-events-none absolute -left-5 bottom-24 opacity-80" />

      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <Sparkle size={20} className="text-gold" />
            <span className="font-display text-[26px]">Christmas Wonderland</span>
          </a>
          <p className="mt-5 max-w-md leading-relaxed text-cream/75">
            Мы верим, что новогоднее волшебство создаётся из маленьких деталей. Помогаем наполнить ваш дом теплом, красотой и
            атмосферой самого любимого праздника.
          </p>
          <div className="mt-7 flex gap-3">
            {[
              { href: `https://wa.me/${SHOP.whatsapp}`, label: 'WhatsApp', Icon: WhatsAppIcon },
              { href: 'https://www.instagram.com/', label: 'Instagram', Icon: InstagramIcon },
              { href: 'https://t.me/', label: 'Telegram', Icon: TelegramIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full text-gold-light ring-1 ring-gold/40 transition-all duration-300 hover:bg-gold hover:text-pine-deep hover:ring-gold"
              >
                <Icon width={19} height={19} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Разделы">
          <p className="font-display text-lg text-gold-light">Покупателям</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href="#catalog" className={link}>
                Каталог
              </a>
            </li>
            <li>
              <button type="button" onClick={() => openModal({ type: 'info', id: 'about' })} className={link}>
                О магазине
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openModal({ type: 'info', id: 'delivery' })} className={link}>
                Доставка и оплата
              </button>
            </li>
            <li>
              <a href="#contacts" className={link}>
                Контакты
              </a>
            </li>
          </ul>
        </nav>

        <address className="not-italic">
          <p className="font-display text-lg text-gold-light">Контакты</p>
          <ul className="mt-5 space-y-4 text-cream/80">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              {SHOP.address}
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={`tel:${SHOP.phone.replace(/\s/g, '')}`} className="hover:text-gold-light">
                {SHOP.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
              {SHOP.hours}
            </li>
          </ul>
        </address>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-[1240px] flex-col gap-2 border-t border-gold/20 px-5 pt-6 text-[13px] text-cream/45 sm:flex-row sm:justify-between sm:px-8 sm:pr-32">
        <span>© {new Date().getFullYear()} Christmas Wonderland</span>
        <span>Адрес и телефон — демонстрационные, заменить перед запуском. Фото: Unsplash.</span>
      </div>
    </footer>
  )
}
