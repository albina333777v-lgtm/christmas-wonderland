# Christmas Wonderland — новогодний интернет-магазин (макет)

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Как запустить (по шагам)

1. Node.js уже установлен в `C:\Users\HP\AppData\Local\Programs\node-v22.23.5-win-x64`.
   Чтобы команды `npm` работали в PowerShell, один раз в окне выполните:
   `$env:Path = "$env:LOCALAPPDATA\Programs\node-v22.23.5-win-x64;$env:Path"`
2. Перейдите в папку проекта: `cd christmas-wonderland`
3. Режим разработки (сайт обновляется сам при сохранении файлов): `npm run dev` → откройте http://localhost:5173
4. Готовая сборка для публикации: `npm run build` → файлы появятся в папке `docs/` — её показывает GitHub Pages.
5. Опубликовать изменения: двойной клик по `publish.bat` (соберёт сайт и отправит на GitHub). Ссылка: https://albina333777v-lgtm.github.io/christmas-wonderland/

## Где что лежит

| Файл | Что в нём |
|---|---|
| `src/data/catalog.ts` | **Все тексты и данные**: категории, товары, цены, наборы, стили, интерьеры, телефон/адрес |
| `src/store/ShopContext.tsx` | Логика корзины и избранного (сохраняются в браузере) |
| `src/lib/orders.ts` | Оформление заказа — сейчас ДЕМО, здесь подключается настоящий сервер/CRM |
| `src/components/` | Блоки страницы: Header, HeroSection, ChristmasTreeScene, InspirationQuote, ProductCategories, ProductCard, FindYourStyle, InspirationGallery, GiftBoxes, Countdown, Advantages, ShoppingCart, Modals, Footer, WhatsAppButton, StarCursor |
| `src/index.css` | Фирменные цвета, шрифты, кнопки, анимации |

## Перед запуском в работу заменить

- Телефон, WhatsApp и адрес — в `SHOP` в `src/data/catalog.ts` (сейчас демонстрационные).
- Ссылки на Instagram и Telegram — в `src/components/Footer.tsx`.
- Фото — сейчас с Unsplash (бесплатная лицензия). Свои фото положите в `public/img/` и укажите в поле `image` путь `./img/имя.jpg`.
- Приём заказов и оплату — в `src/lib/orders.ts`.

## Главная сцена

Это **фотография** настоящего интерьера, поверх которой лежат отдельные слои света
(огоньки, гирлянды, блики, звезда, тёплое свечение). Это не 3D-модель.
Координаты ёлки на фото — константа `TREE` в `ChristmasTreeScene.tsx`: при замене фото их нужно подправить.
