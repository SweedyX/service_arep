# AREPO V2

Full-stack project with **React + TypeScript + Tailwind CSS** frontend and **Laravel API** backend.

## Stack

| Layer    | Technology                    |
|----------|-------------------------------|
| Frontend | React 19, TypeScript, Tailwind CSS, Vite |
| Backend  | Laravel 12 (API-only)         |
| Database | MySQL + Eloquent ORM          |

## Project Structure

```
├── backend/     # Laravel API (no views)
├── frontend/    # React SPA
└── .cursor/     # Project rules
```

## Setup

### Prerequisites

- PHP 8.2+, Composer
- Node.js 18+, npm
- MySQL

### Backend

```bash
cd backend
cp .env.example .env   # if .env doesn't exist
# Edit .env: set DB_DATABASE, DB_USERNAME, DB_PASSWORD for MySQL
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

API runs at **http://localhost:8000**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:5173**

### Database

1. Create a MySQL database named `arepo` (or update `DB_DATABASE` in `.env`)
2. Run `php artisan migrate` in the backend folder

## Database Rules

**Every change to the database structure must use new migrations.**

- Never edit migrations that have already been run
- Use `php artisan make:migration` for schema changes
- All data access via Eloquent ORM

See `.cursor/rules/database-migrations.mdc` for details.

## API Endpoints

| Method | Endpoint      | Description   |
|--------|---------------|---------------|
| GET    | /api/health   | Health check  |

## Default Admin (Dev)

After running `php artisan db:seed`:

- **Email**: `admin@arepo.local`
- **Password**: `password`

Change in production.

## Next Steps

- Define your data models and migrations
- Add API resources and controllers
- Build React components and pages
