# PropSpace — Property Listing App

PropSpace is a full-stack property marketplace where users can register, list properties for rent or sale, browse and filter public listings, and manage their own portfolio from a personal dashboard.

The project is split into two folders:

```
propspace/
├── backend/   # Node.js + Express + MongoDB API
└── frontend/  # React + TypeScript + Vite client
```

## Features

- User registration and login with hashed passwords (bcrypt) and JWT-based authentication
- Protected routes — listings and profile actions require a valid, non-expired token
- Public property feed with search, city, price range, and property type filters
- "My Listings" dashboard showing only properties owned by the logged-in user
- Create, update, and delete listings (authors only — enforced server-side)
- Profile management: update username, email, phone number, avatar, and password
- Loading, empty, and error states throughout the UI
- Client-side form validation before any network request

## Tech Stack

**Backend**
- Node.js, Express
- MongoDB with Mongoose
- JSON Web Tokens (jsonwebtoken)
- bcryptjs for password hashing
- Jest + Supertest for testing

**Frontend**
- React 18 + TypeScript
- Vite
- React Router
- Tailwind CSS
- Axios
- Vitest + React Testing Library for testing

## Prerequisites

- Node.js 18 or later and npm
- A running MongoDB instance (local install, Docker container, or a MongoDB Atlas connection string)

## 1. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API starts on `http://localhost:5000` by default. Check it's running by visiting `http://localhost:5000/api/health`.

### Backend environment variables (`.env`)

| Variable        | Description                                              | Example                                  |
|-----------------|-----------------------------------------------------------|-------------------------------------------|
| `NODE_ENV`      | Environment mode                                          | `development`                              |
| `PORT`          | Port the API listens on                                   | `5000`                                     |
| `MONGODB_URI`   | MongoDB connection string                                 | `mongodb://127.0.0.1:27017/propspace`      |
| `JWT_SECRET`    | Secret used to sign JWTs — use a long random string       | `replace-with-a-strong-secret`             |
| `JWT_EXPIRES_IN`| JWT lifetime                                              | `7d`                                        |
| `CLIENT_ORIGIN` | Allowed origin for CORS (the frontend URL)                | `http://localhost:5173`                    |

> Note: the `.env.example` value `mongodb://mongo:27017/propspace` assumes a Docker network where `mongo` is the database container's hostname. For local development without Docker, point `MONGODB_URI` at `mongodb://127.0.0.1:27017/propspace` instead.

### Backend scripts

| Command           | Description                                |
|-------------------|---------------------------------------------|
| `npm run dev`     | Start the API with nodemon (auto-restart)    |
| `npm start`       | Start the API in production mode             |
| `npm test`        | Run the Jest test suite                      |

## 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app starts on `http://localhost:5173`.

### Frontend environment variables (`.env`)

| Variable        | Description                          | Example                          |
|-----------------|---------------------------------------|------------------------------------|
| `VITE_API_URL`  | Base URL of the backend API           | `http://localhost:5000/api`        |

### Frontend scripts

| Command           | Description                                |
|-------------------|---------------------------------------------|
| `npm run dev`     | Start the Vite dev server                    |
| `npm run build`   | Type-check and build for production          |
| `npm run preview` | Preview the production build locally         |
| `npm test`        | Run the Vitest test suite                    |
| `npm run lint`    | Run ESLint                                   |

## 3. Database

If you don't already have MongoDB running, the quickest option is Docker:

```bash
docker run -d -p 27017:27017 --name propspace-mongo mongo:7
```

With Mongo running on the default port, the backend's default `MONGODB_URI` (`mongodb://127.0.0.1:27017/propspace`) works without any further changes.

## 4. Using the App

1. Open `http://localhost:5173` in your browser.
2. Browse public listings at `/properties` without logging in.
3. Register an account at `/register`, or log in at `/login`.
4. Once logged in, use the dashboard sidebar to:
   - View portfolio stats on the Dashboard
   - Add a new property listing
   - View, edit, or delete your own listings under "My Listings"
   - Update your profile information and change your password

## API Reference

All endpoints are prefixed with `/api`. Protected routes require an `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint              | Auth required | Description                  |
|--------|------------------------|---------------|-------------------------------|
| POST   | `/auth/register`       | No            | Create a new account          |
| POST   | `/auth/login`           | No            | Log in and receive a JWT       |
| POST   | `/auth/logout`          | Yes           | Log out                        |
| GET    | `/auth/me`              | Yes           | Get the current user           |

### Users

| Method | Endpoint                | Auth required | Description                       |
|--------|--------------------------|---------------|--------------------------------------|
| GET    | `/users/profile`          | Yes           | Get the current user's profile        |
| PUT    | `/users/profile`           | Yes           | Update profile fields                 |
| PUT    | `/users/change-password`   | Yes           | Change password (requires old one)    |

### Properties

| Method | Endpoint                    | Auth required | Description                                            |
|--------|------------------------------|---------------|-----------------------------------------------------------|
| GET    | `/properties`                 | No            | List public properties (supports `search`, `city`, `minPrice`, `maxPrice`, `propertyType`, `page`) |
| GET    | `/properties/:id`              | No            | Get a single property                                      |
| GET    | `/properties/my-listings`      | Yes           | List the current user's properties                         |
| GET    | `/properties/dashboard/stats`  | Yes           | Get dashboard summary stats                                |
| POST   | `/properties`                  | Yes           | Create a new property                                      |
| PUT    | `/properties/:id`               | Yes           | Update a property (author only)                            |
| DELETE | `/properties/:id`                | Yes           | Delete a property (author only)                             |

## Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

> The backend tests use `mongodb-memory-server`, which downloads a MongoDB binary the first time it runs — an internet connection is required for that initial download.

## Project Structure

### Backend

```
backend/
└── src/
    ├── config/        # Environment and database connection
    ├── constants/      # Shared constants (e.g. property types)
    ├── controllers/     # Request/response handling
    ├── errors/           # Custom error classes
    ├── middleware/        # Auth and error-handling middleware
    ├── models/             # Mongoose schemas
    ├── repositories/        # Database access layer
    ├── routes/                # Express route definitions
    ├── services/               # Business logic
    ├── utils/                    # Helpers (JWT, async handler)
    ├── validators/                # Request payload validation
    ├── __tests__/                  # Jest test suites
    ├── app.js                       # Express app setup
    └── server.js                     # App entry point
```

### Frontend

```
frontend/
└── src/
    ├── components/    # Reusable UI components
    ├── context/         # React context (auth state)
    ├── layouts/           # Page layouts (public / dashboard)
    ├── pages/              # Route-level pages
    ├── services/             # API client and endpoint wrappers
    ├── styles/                 # Global styles
    ├── types/                    # Shared TypeScript types
    ├── utils/                      # Helpers (token storage)
    ├── validators/                   # Client-side form validation
    └── App.tsx                         # Route definitions
```

## Docker

Both `backend` and `frontend` include a `Dockerfile` for containerized deployments:

- `backend/Dockerfile` builds a Node.js image that runs the API on port `5000`.
- `frontend/Dockerfile` builds the static site and serves it with Nginx on port `80`.

To run either standalone:

```bash
# Backend
cd backend
docker build -t propspace-backend .
docker run -p 5000:5000 --env-file .env propspace-backend

# Frontend
cd frontend
docker build -t propspace-frontend .
docker run -p 8080:80 propspace-frontend
```

> When running both containers together, make sure the backend's `MONGODB_URI` points to a reachable Mongo instance and `CLIENT_ORIGIN` matches the frontend's URL.
