# Webpack Advanced Configuration Project

Навчальний проєкт із розширеною конфігурацією **Webpack 5**.

## Реалізований функціонал

- **Webpack DevServer** для автоматичного перезавантаження сторінки при змінах.
- **Робота з CSS** (`css-loader`, `mini-css-extract-plugin`).
- **Препроцесори стилів** — підтримка **SCSS/Sass** (`sass-loader`) та **LESS** (`less-loader`).
- **Компіляція TypeScript** (`ts-loader`, `tsconfig.json`).
- **Транспіляція JavaScript** через **Babel** (`babel-loader`, `@babel/preset-env`).
- **Перевірка коду** за допомогою **ESLint** (`eslint-webpack-plugin`).
- **Візуалізація бандлу** через **Webpack Bundle Analyzer** (`dist/report.html`).
- **Хешування файлів**, локальні шрифти, зображення та `splitChunks`.

## Встановлення та запуск

1. Встановіть залежності:

```bash
npm install
```

2. Запустіть сервер розробки:

```bash
npm run dev
```

3. Зберіть проєкт та відкрийте звіт Bundle Analyzer:

```bash
npm run build
```
