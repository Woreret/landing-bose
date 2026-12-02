# Bose Landing

Лабораторна робота №10, **варіант 3** — адаптивний лендінг Bose на Vite + Pug + SCSS з BEM та каскадними шарами `@layer`. Без JavaScript: меню працює на чистому CSS.

- **Макет Figma:** [BOSE New Version (node-id: 6703-88)](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88&p=f&t=Xs1fNos6DMp9O5fK-0)
- **GitHub Pages:** [https://Woreret.github.io/landing-bose/](https://Woreret.github.io/landing-bose/)

## Команди

| Команда           | Опис                                                            |
| ----------------- | --------------------------------------------------------------- |
| `npm install`     | встановлення залежностей (разом із husky-хуком)                 |
| `npm run dev`     | dev-сервер Vite                                                 |
| `npm run build`   | збірка в `dist/`                                                |
| `npm run preview` | перегляд збірки                                                 |
| `npm run lint`    | Stylelint (SCSS) + перевірка Prettier                           |
| `npm run format`  | форматування Prettier                                           |
| `npm run images`  | AVIF/WebP/JPG з оригіналів у `assets-source/` (експорт з Figma) |

Додатково: `npm run check:layers` перевіряє, що всі браузери з `.browserslistrc` підтримують `@layer`.
Деплой на GitHub Pages виконує workflow `.github/workflows/deploy.yml` (`base: '/landing-bose/'` у `vite.config.js`).

## BEM-декомпозиція

Однакові за виглядом елементи — один блок з модифікаторами.

| Блок                                  | Елементи / модифікатори                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------------------------- |
| `header`                              | `__wrapper`, `__logo-link`, `__logo`, `__actions`, `__phone`, `__phone-number`, `__icon` |
| `burger`                              | `__icon` (`--default`, `--hover`, `--close`)                                             |
| `menu`                                | `__inner`, `__nav`, `__link`, `__cta`, `__phone`, `__call`                               |
| `hero`                                | `__media`, `__img`, `__container`, `__title`                                             |
| `sound-wave`                          | `__bar`                                                                                  |
| `section-title`                       | `--narrow`                                                                               |
| `recommended`                         | `__title`, `__grid`, `__item`                                                            |
| `product-card` (3 однакові картки)    | `__media`, `__img`, `__body`, `__name`, `__category`, `__price`                          |
| `categories`                          | `__title`, `__row`, `__caption`, `__more`, `__btn`                                       |
| `category-photo` (6 фото, 2 розміри)  | `--square`, `--wide`, `__img` (`--shift-mid`, `--shift-right`)                           |
| `btn`                                 | кнопки «View all» і «Send» — один блок                                                   |
| `why-buy`                             | `__title`, `__body`, `__list`, `__item`, `__text`                                        |
| `contacts`                            | `__title`, `__grid`, `__form`, `__send`, `__list`, `__item`, `__label`, `__value`        |
| `field` (поля Name / Email / Message) | `__input`, `__textarea`                                                                  |
| `banner`                              | `__img`                                                                                  |

## Архітектура стилів

### Структура

```
src/styles/
  main.scss              # точка входу
  abstracts/             # змінні, функції, міксини, _layers.scss
  reset/                 # @layer reset
  base/                  # @layer base        (шрифти Inter, :root, body)
  layout/                # @layer layout      (.container, .grid, .section, .header)
  components/            # @layer components  (BEM-блоки)
  utilities/             # @layer utilities   (.u-text-left, .visually-hidden)
```

Одна папка — один шар. Усі стилі лежать у `@layer`, поза шарами правил немає.

### Правила іменування

BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`; усе в kebab-case, без вкладення селекторів більше ніж на один рівень. Утиліти мають префікс `u-`. Перевіряється Stylelint (`selector-class-pattern`).

### Порядок каскаду

Порядок шарів оголошується один раз (`abstracts/_layers.scss`, підключається першим у `main.scss`):

```scss
@layer reset, base, layout, components, utilities;
```

Пізніший шар завжди сильніший за ранній, незалежно від специфічності селекторів. Тому:

`.page .section-title { text-align: center }` (специфічність 0,2,0, шар `components`) програє
`.u-text-left { text-align: left }` (0,1,0, шар `utilities`). Це видно на заголовку «Why buy direct from Bose».

`.browserslistrc` містить лише браузери з підтримкою `@layer` (Chrome/Edge ≥ 99, Firefox ≥ 97, Safari/iOS ≥ 15.4).

## Сітка (Mobile First, CSS Grid)

| Ширина | Колонки | Колонка | Gutter | Margin |
| ------ | ------- | ------- | ------ | ------ |
| 320    | 2       | 130     | 20     | 20     |
| 744    | 6       | 80      | 24     | 72     |
| 1260   | 12      | 63      | 24     | 120    |

Реалізація: `.container` (max-width 1260, бічні відступи за таблицею) + `.grid` (`grid-template-columns: repeat(N, minmax(0, 1fr))`, `column-gap`). Елементи розміщуються через `grid-column` (`span 4`, `2 / span 4` тощо). Брейкпоінти 744 і 1260 — через міксин `mq()`.

## PerfectPixel: накладання макета на сторінку (50 %)

| 320                               | 744                               | 1260                                |
| --------------------------------- | --------------------------------- | ----------------------------------- |
| ![320](docs/perfectpixel-320.jpg) | ![744](docs/perfectpixel-744.jpg) | ![1260](docs/perfectpixel-1260.jpg) |

## Перевірки

- **W3C Validator:** 0 помилок і попереджень

![W3C Validator](docs/w3c-validator.png)

- **PageSpeed Insights — Mobile:** Performance 99, Accessibility 96, Best Practices 100, SEO 100

![PageSpeed Insights Mobile](docs/pagespeed-mobile.png)

- **PageSpeed Insights — Desktop:** Performance 100, Accessibility 96, Best Practices 100, SEO 100

![PageSpeed Insights Desktop](docs/pagespeed-desktop.png)
