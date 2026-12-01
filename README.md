# ShopChop (React + Vite)

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # сборка в dist/
npm run preview    # просмотр сборки
```

Нужен Node.js 18+.

## Что нужно положить вручную

1. **Картинки** — всё из старой папки `images/` в `public/images/`
   (lOGO.jpeg, jordan_ball.jpeg, bag.webp, gatorate.jpeg и т. д.).
   Регистр имён важен: код ссылается на `/images/lOGO.jpeg`.
2. **Подробные страницы товаров** — файлы `*_product.html` (и `Suit_Nike.html`)
   в папку `old-site/`, затем:

   ```bash
   npm run products
   ```

   Скрипт пересоздаст `src/data/products.js`: данные карточек берёт из
   `old-site/catalog.html`, характеристики, описание и блок «Кратко о товаре» —
   из `*_product.html`. Сейчас в проекте подробно заполнен только товар
   «Бутылка Gatorade» (остальных файлов при сборке не было), у остальных
   на странице товара показываются данные из каталога.

## Структура

- `src/data/products.js` — данные 15 товаров
- `src/pages/` — Home, Catalog, Product (один компонент на все товары), About, Contacts
- `src/components/` — Header, Footer, ProductCard, Modal, AppModals, OrderDialog, Faq, Layout
- `src/context/FavoritesContext.jsx` — избранное (сохраняется в localStorage)
- Маршруты: `/`, `/catalog`, `/product/:id`, `/about`, `/contacts`

## Публикация

`npm run build`, затем загрузите `dist/`. Для Netlify файл `public/_redirects`
уже добавлен. Для GitHub Pages замените `BrowserRouter` на `HashRouter` в `src/main.jsx`.
