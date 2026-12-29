# MobFix

MobFix is a device repair booking app. Customers can find a repair service, submit a repair request, choose an appointment slot, and follow booking progress. Staff tools support service and booking operations.

## Live app

- **Frontend:** [mobfix.onrender.com](https://mobfix.onrender.com/)
- **Service catalog API:** [GET /api/services](https://mobfix-backend-5luj.onrender.com/api/services)
- **Backend health:** [GET /health](https://mobfix-backend-5luj.onrender.com/health)

The service catalog API requires seeded services. To add the sample repair catalog to your own database, see [Seed the service catalog](#seed-the-service-catalog).

## Screenshots

Screenshots below show representative UI and booking steps. The gallery intentionally omits captures containing personal contact details or booking references.

### Landing page

![MobFix home page](screenshots/Screenshot%202026-12-29%20221349.png)

### Repair workflow

![Repair workflow overview](screenshots/Screenshot%202026-12-29%20220822.png)

### Service catalog UI (development sample)

![Service catalog interface](screenshots/Screenshot%202026-12-29%20225441.png)

### Sign in and registration

| Sign in | Create account |
|---|---|
| ![Sign-in form](screenshots/Screenshot%202026-12-29%20221446.png) | ![Registration form](screenshots/Screenshot%202026-12-29%20221455.png) |

### Booking

| Device information | Choose an appointment |
|---|---|
| ![Booking device information](screenshots/Screenshot%202026-12-29%20232751.png) | ![Booking schedule](screenshots/Screenshot%202026-12-29%20232913.png) |

## Features

- Browse repair services with platform, category, search, and sort options
- Register and sign in with role-aware access
- Submit bookings with device, issue, urgency, contact, and appointment details
- Check appointment availability before booking
- Track booking status and repair progress
- Staff workflows for quotes, technician assignments, and booking status
- Separate payment status from repair completion
- Service illustrations with local fallbacks when a remote image fails

## Technology

| Area | Stack |
|---|---|
| Frontend | Angular, TypeScript, RxJS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Hosting | Render |

## Repository layout

```text
backend/
  config/       Database connection
  middleware/   Authentication and request validation
  models/       MongoDB/Mongoose models
  routes/       API endpoints
  scripts/      Admin and sample service seeding
  services/     Booking lifecycle and availability logic
  test/         Backend tests
mobfix-frontend/
  src/app/      Angular pages, components, and services
  src/assets/   Repair illustrations and runtime configuration
docs/capstone/  Project and test documentation
render.yaml     Render service configuration
screenshots/   Application screenshots
```

## Run locally

### Requirements

- Node.js 20 or later
- npm
- MongoDB connection string

### Backend

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `FRONTEND_URL`. Keep this file private; never place database credentials in frontend configuration or commit them.

Start the API:

```powershell
npm run dev
```

The API listens on `http://localhost:5000` by default.

### Seed the service catalog

With `MONGO_URI` set in `backend/.env`, run from the `backend` directory:

```powershell
npm run seed-services
```

The script inserts the six sample services only when a service with the same name does not already exist. It does not delete existing services.

### Frontend

In another terminal:

```powershell
cd mobfix-frontend
npm ci
npm start
```

The Angular development server listens on `http://localhost:4200`. For local development, the frontend uses `http://localhost:5000/api`.

## Configuration

Backend settings belong in `backend/.env` or the backend hosting provider's secret environment settings.

| Variable | Purpose |
|---|---|
| `MONGO_URI` | MongoDB connection string for the backend |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `FRONTEND_URL` | Allowed frontend origin; comma-separated origins are supported |
| `PORT` | Backend port; defaults to `5000` |
| `APPOINTMENT_SLOT_CAPACITY` | Maximum active bookings per time slot |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Optional welcome-email configuration |

For a deployed frontend, `API_URL` must be the backend API base URL ending in `/api`, for example `https://your-backend.onrender.com/api`. Do not put `MONGO_URI` or database credentials in frontend environment variables; frontend configuration is public.

## Render deployment

The repository includes [render.yaml](render.yaml). When creating services manually:

### Backend web service

- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`
- Health check: `/health`
- Set `MONGO_URI`, `JWT_SECRET`, and `FRONTEND_URL` in the backend's environment settings.

### Frontend static site

- Root directory: `mobfix-frontend`
- Use the build command and publish directory defined in `render.yaml`.
- Set `API_URL` to the backend URL ending in `/api`.
- Rewrite `/*` to `/index.html` for Angular routes.

## Tests and build

Backend tests:

```powershell
cd backend
npm test
```

Frontend tests:

```powershell
cd mobfix-frontend
npm test -- --watch=false --browsers=ChromeHeadless
```

Production frontend build:

```powershell
cd mobfix-frontend
npm run build
```
