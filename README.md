# LinkedIn Vacancy Bot

Телеграм-бот для автоматической публикации вакансий из PostgreSQL в Telegram-канал. Читает неопубликованные вакансии из базы, форматирует и отправляет в канал, уведомляет администратора о результате.

## Требования

- Node.js 18+
- npm
- PostgreSQL (локальный или удалённый)
- Telegram-бот (создаётся через @BotFather)

---

## Быстрый старт

### 1. Клонировать репозиторий

```bash
git clone https://github.com/daamiir/linkedin-telegram-bot.git
cd parser-linkedin
```

### 2. Установить Node.js

Проверьте, установлен ли Node.js:

```bash
node -v
```

Если нет — установите через менеджер версий nvm (рекомендуется):

```bash
# Linux / macOS
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 18
nvm use 18
```

Или скачайте установщик с [nodejs.org](https://nodejs.org).

### 3. Установить зависимости

```bash
npm install
```

Будут установлены следующие пакеты:

| Пакет | Версия | Назначение |
|---|---|---|
| `telegraf` | ^4.16.3 | Фреймворк для Telegram Bot API |
| `pg` | ^8.18.0 | PostgreSQL-клиент для Node.js |
| `dotenv` | ^17.3.1 | Загрузка переменных окружения из `.env` |
| `typescript` | ^5.9.3 | Компилятор TypeScript |
| `ts-node` | ^10.9.2 | Запуск TypeScript без компиляции |
| `@types/node` | ^25.3.0 | TypeScript-типы для Node.js |
| `@types/pg` | ^8.16.0 | TypeScript-типы для pg |

### 4. Настроить окружение

```bash
# Windows
copy .env.example .env

# Linux / macOS
cp .env.example .env
```

Открыть `.env` и заполнить переменные:

```env
BOT_TOKEN=ваш_токен_бота
ADMIN_CHAT_ID=ваш_chat_id
CHANNEL_ID=@username_канала
DATABASE_URL=postgresql://user:password@localhost:5432/database
```

#### Где взять значения:

**`BOT_TOKEN`** — создайте бота через [@BotFather](https://t.me/BotFather): отправьте `/newbot`, следуйте инструкциям, скопируйте токен.

**`ADMIN_CHAT_ID`** — напишите [@userinfobot](https://t.me/userinfobot), он пришлёт ваш числовой chat ID.

**`CHANNEL_ID`** — username вашего Telegram-канала (например `@myJobsChannel`). Бот должен быть добавлен в канал как **администратор**.

**`DATABASE_URL`** — строка подключения к PostgreSQL. Формат: `postgresql://USER:PASSWORD@HOST:PORT/DATABASE`

### 5. Запустить бота

**Режим разработки** (TypeScript напрямую):

```bash
npm run dev
```

**Продакшн** (сборка + запуск):

```bash
npm run build
npm start
```

---

## Запуск по расписанию (cron)

Бот — это скрипт, а не постоянный сервер. Рекомендуется запускать через cron. Пример — каждые 30 минут:

```bash
crontab -e
```

Добавить строку:

```
*/30 * * * * cd /path/to/project && npm start >> logs/cron.log 2>&1
```

---

## Публикация на GitHub

Если репозиторий ещё не под Git:

```bash
git init
git add .
git commit -m "feat: initial commit"
```

На [GitHub](https://github.com/new) создайте новый репозиторий (без README/gitignore). Затем:

```bash
git remote add origin https://github.com/YOUR_USERNAME/parser-linkedin.git
git branch -M main
git push -u origin main
```

Файл `.env` прописан в `.gitignore` и никогда не попадёт в репозиторий — другие разработчики копируют `.env.example` в `.env` и подставляют свои значения.

---

## Лицензия

MIT
