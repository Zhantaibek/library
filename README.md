# Book Library API

REST API для управления книгами, авторами и категориями. Реализовано на **TypeScript**, **Node.js**, **Express** и **Prisma ORM** (PostgreSQL).

## Архитектура

```
Controller → Service → Repository → Prisma
```

- **DTO** — сущности не отдаются напрямую в API
- **Swagger** — полная документация endpoints
- **Faker** — генерация 10 000+ связанных записей
- **JUnit-аналог** — unit-тесты на Jest
- **Basic Auth** — опциональная защита API (Spring Security аналог)

## Требования

- Node.js 18+
- PostgreSQL 14+ (или Docker)

## Быстрый старт (Docker — одна команда)

```bash
docker compose up --build
```

После запуска:
- API: http://localhost:3000
- Swagger: http://localhost:3000/api/docs
- Health: http://localhost:3000/health

Docker автоматически применит миграции и заполнит БД тестовыми данными.

## Локальный запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка окружения

```bash
cp .env.example .env
```

Отредактируйте `DATABASE_URL` при необходимости.

### 3. Запуск PostgreSQL

```bash
docker compose up db -d
```

### 4. Миграции и генерация клиента Prisma

```bash
npm run db:generate
npm run db:migrate
```

### 5. Заполнение БД (10 000 книг)

```bash
npm run db:seed
```

Seed создаёт:
- **500** авторов
- **60** категорий (10 корневых + по 5 подкategorий)
- **10 000** книг со связями author/category

### 6. Запуск сервера

```bash
# Development (hot reload)
npm run dev

# Production
npm run build && npm start
```

## API

Базовый URL: `http://localhost:3000`

### Книги

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/books` | Список книг (пагинация + сортировка) |
| GET | `/api/books/search` | Поиск и фильтрация |
| GET | `/api/books/{id}` | Книга по ID |

**Query-параметры (список и поиск):**

| Параметр | Тип | Описание |
|----------|-----|----------|
| `page` | integer | Номер страницы (default: 1) |
| `limit` | integer | Записей на странице (default: 20, max: 100) |
| `sortBy` | string | `title` или `publishedYear` |
| `sortOrder` | string | `asc` или `desc` |

**Фильтры поиска (`/api/books/search`):**

| Параметр | Описание |
|----------|----------|
| `title` | Частичное совпадение по названию |
| `category` | ID или имя категории |
| `author` | ID или имя автора |

**Примеры:**

```bash
# Список с пагинацией и сортировкой
curl "http://localhost:3000/api/books?page=1&limit=10&sortBy=publishedYear&sortOrder=desc"

# Поиск по названию
curl "http://localhost:3000/api/books/search?title=novel&page=1&limit=20"

# Фильтр по автору и категории
curl "http://localhost:3000/api/books/search?author=John&category=Fiction"
```

**Пример ответа:**

```json
{
  "data": [
    {
      "id": 1,
      "title": "The Great Novel",
      "description": "A fascinating story",
      "content": "Chapter 1...",
      "publishedYear": 2020,
      "author": {
        "id": 5,
        "fullName": "John Doe",
        "email": "john@example.com"
      },
      "category": {
        "id": 2,
        "name": "Fiction",
        "description": "Fictional works",
        "parentId": 1
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 10000,
    "totalPages": 500
  }
}
```

### Категории

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/api/categories` | Все категории |
| GET | `/api/categories/{id}` | Категория с дочерними и счётчиком книг |

## Swagger

Интерактивная документация: **http://localhost:3000/api/docs**

OpenAPI JSON: **http://localhost:3000/api/docs.json**

## Basic Auth (опционально)

```env
AUTH_ENABLED=true
AUTH_USERNAME=admin
AUTH_PASSWORD=secret
```

```bash
curl -u admin:secret http://localhost:3000/api/books
```

## Тесты

```bash
npm test
```

Покрытие:
- `BookService` — пагинация, поиск, маппинг
- DTO mappers
- Config helpers
- HTTP endpoints (с mock Prisma)

## Схема БД

```
Author (1) ──< Book >── (1) Category
                      │
                      └── parent_id → Category (self-reference)
```

| Таблица | Поля |
|---------|------|
| `authors` | id, full_name, email, birthdate |
| `categories` | id, name, description, parent_id |
| `books` | id, title, description, content, published_year, author_id, category_id |

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер с hot reload |
| `npm run build` | Сборка TypeScript |
| `npm start` | Production запуск |
| `npm run db:generate` | Генерация Prisma Client |
| `npm run db:migrate` | Применение миграций |
| `npm run db:seed` | Заполнение БД |
| `npm run db:setup` | Миграции + seed |
| `npm test` | Unit-тесты |

## Структура проекта

```
src/
├── config/         # Конфигурация, Swagger
├── controllers/    # HTTP handlers
├── services/       # Бизнес-логика
├── repositories/   # Доступ к данным (Prisma)
├── dto/            # Data Transfer Objects
├── mappers/        # Entity → DTO
├── middleware/     # Auth, error handling
├── routes/         # Маршруты + Swagger annotations
├── app.ts          # Express app factory
└── index.ts        # Entry point
prisma/
├── schema.prisma   # Модели БД
├── seed.ts         # Генерация данных (Faker)
└── migrations/     # SQL миграции
tests/              # Jest unit tests
```
