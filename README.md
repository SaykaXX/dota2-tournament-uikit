# Dota 2 Tournament Tracker — UI Kit & FSD App

🌐 **Демо проекта (Vercel):** https://dota2-tournament-uikit.vercel.app

Учебный пет-проект трекера киберспортивных турниров по Dota 2, разработанный на базе **Vite + React + TypeScript** по методологии **Feature-Sliced Design (FSD)**.

## Реализованный стек и требования
- **Стек:** Vite, React, TypeScript, CSS Modules, `classnames`, `react-router-dom`.
- **Stateless UI Kit (`src/shared/ui`):**
  - `Button` — кнопки с вариантами оформления (`primary`, `secondary`, `outline`) и размерами (`sm`, `md`, `lg`).
  - `Text` — типографика с полиморфным тегом (`h1`–`h3`, `p`, `span`) и стилями (`title`, `subtitle`, `body`, `caption`).
  - `Input` — текстовое поле и `checkbox` для фильтрации турниров.
  - `Iframe` — изолированный виджет-информер призового фонда.
  - `Slider` — виртуализированный слайдер матчей (рендерит только видимое окно элементов с плавной прокруткой).
- **Архитектура FSD:** `app`, `pages`, `widgets`, `entities`, `shared` (`ui`, `utils`, `api`).
- **Дополнительно:** переключение тёмной и светлой темы с сохранением в `localStorage`, страница сетки плей-офф Double Elimination (`/playoff`), конфигурация для деплоя на Vercel (`vercel.json`).

## Запуск проекта локально

\`\`\`bash
npm install
npm run dev
\`\`\`

## Сборка для продакшена

\`\`\`bash
npm run build
\`\`\`
