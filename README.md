# Telegram Mini App Template

Production-ready шаблон для разработки Telegram Mini Apps.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **@tma.js/sdk-react** - Telegram SDK
- **@telegram-apps/telegram-ui** - UI компоненты
- **Zustand** - клиентский state
- **React Query** - серверный state
- **@tonconnect/ui-react** - TON кошелек
- **Framer Motion** - анимации
- **React Router v6** - роутинг

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build

# Превью продакшен-сборки
npm run preview
```

## Структура проекта

```
src/
├── app/                    # Entry point
│   ├── App.tsx            # Главный компонент
│   ├── Router.tsx         # Маршрутизация
│   └── main.tsx           # Точка входа
├── components/
│   ├── ui/                # UI компоненты
│   ├── layout/            # Layout (AppShell, TabBar)
│   ├── feedback/          # ErrorBoundary, Loading
│   └── features/          # Onboarding, Wallet
├── hooks/
│   ├── telegram/          # Telegram хуки
│   ├── useWallet.ts       # TON Connect
│   └── useOnboarding.ts   # Onboarding
├── services/
│   ├── api/               # API клиент
│   ├── analytics.ts       # Аналитика
│   └── storage.ts         # LocalStorage
├── store/                 # Zustand stores
├── pages/                 # Страницы
├── providers/             # React providers
├── utils/                 # Утилиты
├── types/                 # TypeScript типы
└── styles/                # CSS стили
```

## Возможности

### Telegram Integration
- ✅ Инициализация SDK (ready, expand, disableVerticalSwipes)
- ✅ MainButton с haptic feedback
- ✅ BackButton интеграция с React Router
- ✅ CloudStorage для синхронизации данных
- ✅ Popup/Alert/Confirm диалоги
- ✅ Темы (light/dark) через CSS переменные
- ✅ Safe Area для notch/dynamic island

### State Management
- ✅ Zustand для UI state (persist в localStorage)
- ✅ React Query для API данных (кеширование, ретраи)
- ✅ CloudStorage sync между устройствами

### TON Connect
- ✅ Подключение кошелька
- ✅ Отправка транзакций
- ✅ Отключение кошелька

### UX
- ✅ Onboarding flow (2-3 шага)
- ✅ Анимированные переходы страниц
- ✅ Haptic feedback на действиях
- ✅ Loading/Error states
- ✅ Skeleton loaders

## Настройка

### Переменные окружения

Создайте `.env` файл:

```env
VITE_API_URL=https://api.yourapp.com
VITE_BOT_USERNAME=your_bot
VITE_APP_NAME=app
VITE_TONCONNECT_MANIFEST_URL=https://yourapp.com/tonconnect-manifest.json
```

### TON Connect Manifest

Обновите `public/tonconnect-manifest.json`:

```json
{
  "url": "https://yourapp.com",
  "name": "Your App Name",
  "iconUrl": "https://yourapp.com/icon-192.png"
}
```

### BotFather

1. Создайте бота: `@BotFather` → `/newbot`
2. Настройте Mini App: `/mybots` → Bot Settings → Menu Button
3. Укажите URL вашего приложения (HTTPS обязателен)

## Локальная разработка

### В браузере (Mock режим)

При запуске `npm run dev` в браузере автоматически создается mock Telegram окружение.

### В Telegram

1. Запустите туннель:
```bash
# ngrok
ngrok http 3000

# или Cloudflare
cloudflared tunnel --url http://localhost:3000
```

2. Укажите URL туннеля в BotFather
3. Откройте бота в Telegram

## Деплой

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Cloudflare Pages

```bash
npm i -g wrangler
wrangler pages deploy dist
```

## Performance

Цели:
- FCP < 1.5s
- TTI < 2s
- Bundle < 200KB (gzip)

Оптимизации:
- Code splitting по страницам
- Manual chunks (vendor-react, vendor-telegram, etc.)
- Gzip + Brotli compression
- Tree shaking

## Безопасность

⚠️ **Важно**: Всегда валидируйте `initData` на сервере!

```typescript
// Пример валидации на сервере
import crypto from 'crypto';

function validateInitData(initData: string, botToken: string): boolean {
  const urlParams = new URLSearchParams(initData);
  const hash = urlParams.get('hash');
  urlParams.delete('hash');

  const dataCheckString = Array.from(urlParams.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(botToken)
    .digest();

  const calculatedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  return calculatedHash === hash;
}
```

## Документация

Подробная документация в папке `telegram-miniapps-research/`:
- [CHEATSHEET.md](../telegram-miniapps-research/CHEATSHEET.md) - Краткий справочник
- [01-official-documentation.md](../telegram-miniapps-research/01-official-documentation.md) - API
- [06-security.md](../telegram-miniapps-research/06-security.md) - Безопасность

## Лицензия

MIT
