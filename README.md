# Webpack Custom Configuration Project

Навчальний проєкт з індивідуальною конфігурацією **Webpack 5**.

## Реалізований функціонал

- **Хешування імен файлів** (`[contenthash]`) для JS, CSS, зображень та шрифтів.
- **Локальні шрифти** через `asset/resource` та `@font-face`.
- **Робота із зображеннями** через `asset/resource`.
- **Інтеграція CSS** за допомогою `css-loader` та `mini-css-extract-plugin`.
- **Оптимізація зовнішніх бібліотек** (`lodash`) через `optimization.splitChunks`.

## Встановлення та запуск

1. Встановіть залежності:

```bash
npm install
```

2. Запустіть сервер розробки:

```bash
npm run dev
```

3. Зберіть фінальний білд у папку `dist/`:

```bash
npm run build
```
