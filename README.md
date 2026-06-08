# Doctor Appointment App

Full-stack doctor appointment booking system.

## Stack
- **Backend** — Laravel 13 REST API
- **Frontend** — React 19 + TypeScript + shadcn/ui

## Setup

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

![Homepage](screenshots/screenshot.png)