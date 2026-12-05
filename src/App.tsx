/*
 * Порядок секций — «праздничная история»:
 * роскошная сцена → светлая надпись → каталог → тёмные стили → вдохновение →
 * подарочные наборы → обратный отсчёт → преимущества → контакты.
 */
import { MotionConfig } from 'framer-motion'
import { ShopProvider } from './store/ShopContext'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import InspirationQuote from './components/InspirationQuote'
import ProductCategories from './components/ProductCategories'
import FindYourStyle from './components/FindYourStyle'
import InspirationGallery from './components/InspirationGallery'
import GiftBoxes from './components/GiftBoxes'
import Countdown from './components/Countdown'
import Advantages from './components/Advantages'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ShoppingCart from './components/ShoppingCart'
import Modals, { Toast } from './components/Modals'
import StarCursor from './components/StarCursor'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ShopProvider>
        <Header />
        <main>
          <HeroSection />
          <InspirationQuote />
          <ProductCategories />
          <FindYourStyle />
          <InspirationGallery />
          <GiftBoxes />
          <Countdown />
          <Advantages />
        </main>
        <Footer />
        <WhatsAppButton />
        <ShoppingCart />
        <Modals />
        <Toast />
        <StarCursor />
      </ShopProvider>
    </MotionConfig>
  )
}
