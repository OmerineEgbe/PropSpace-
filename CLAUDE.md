# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**PropSpace** is a full-stack property marketplace. The repo has two independent apps:

- `backend/` — Node.js + Express + MongoDB REST API (CommonJS, port 5000)
- `frontend/` — React 18 + TypeScript + Vite SPA (ESM, port 5173)

## Development Commands

### Backend
```bash
cd backend
npm run dev        # nodemon auto-restart
npm test           # Jest (--runInBand, uses mongodb-memory-server)
npm run test:watch
```

### Frontend
```bash
cd frontend
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build
npm test           # Vitest (--run, single pass)
npm run lint       # ESLint
```

### Run a single test file
```bash
# Backend
cd backend && npx jest src/__tests__/auth.test.js

# Frontend
cd frontend && npx vitest run src/components/__tests__/PropertyForm.test.tsx
```

## Environment Setup

Backend `.env` (copy from `.env.example`):
- `MONGODB_URI` — use `mongodb://127.0.0.1:27017/propspace` for local dev (not `mongo:27017`, which is Docker-only)
- `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_ORIGIN=http://localhost:5173`

Frontend `.env` (copy from `.env.example`):
- `VITE_API_URL=http://localhost:5000/api`

Quick MongoDB via Docker: `docker run -d -p 27017:27017 --name propspace-mongo mongo:7`

Health check: `GET http://localhost:5000/api/health`

## Architecture

### Backend layering (strict top-down)
```
routes → controllers → services → repositories → models
```
- **Controllers** handle req/res only; all business logic lives in **services**.
- **Repositories** are the sole Mongoose access point — services never call models directly.
- `asyncHandler` wraps every async controller so thrown errors bubble to the global `errorHandler` middleware.
- `AppError(message, statusCode)` is the only error class; throw it from services/repos for known failures.

### Frontend data flow
- `AuthContext` (`src/context/AuthContext.tsx`) is the single source of truth for the logged-in user and JWT. It reads the token from storage on mount via `refreshUser → GET /auth/me`.
- Token persistence: `src/utils/storage.ts` writes to `localStorage` (remember me) or `sessionStorage`.
- API calls go through `src/services/api.ts` (Axios instance with base URL + auth header injector), then domain-specific service files (`authService`, `userService`, `propertyService`).
- `ProtectedRoute` wraps all dashboard routes; it reads `useAuth()` and redirects to `/login` when unauthenticated.

### Route structure
- Public routes live under `PublicLayout`; authenticated dashboard routes live under `ProtectedRoute → DashboardLayout`.
- Dashboard paths are all prefixed `/dashboard/`.

### Validation
- Backend: `src/validators/` uses plain functions that throw `AppError`; called at the top of each controller.
- Frontend: `src/validators/forms.ts` returns error strings; called before any API request.

### Property ownership
Ownership (`property.author === userId`) is enforced server-side in `propertyService`. The frontend hides edit/delete UI for non-owners, but the backend is authoritative.
