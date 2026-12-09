# Hotel Booking Platform

A full-stack hotel booking platform with separate customer, hotel-owner, and administrator workflows.

## Highlights

- Search hotels by city and availability
- Secure room booking with server-side date and overlap validation
- Hotel-owner registration, room management, and revenue dashboard
- Administrator moderation, user management, platform analytics, and audit history
- Role-based API authorization
- Stripe payment integration
- Clerk authentication and webhooks
- Cloudinary image uploads
- Email notifications through SMTP
- Docker Compose support for local development

## Architecture

```text
React + Vite + Tailwind CSS
            |
       Express API
            |
 MongoDB + Clerk + Stripe
            |
 Cloudinary + SMTP email
```

The `client` application contains the user-facing booking and dashboard flows. The `server` application owns authorization, validation, persistence, integrations, and administrative operations.

## Technology

- Frontend: React, Vite, Tailwind CSS, React Router
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: Clerk
- Payments: Stripe
- Media: Cloudinary
- Email: Nodemailer and SMTP
- Operations: Docker Compose, Vercel configuration, GitHub Actions

## Security and data integrity

- Protected routes enforce user roles on the server.
- Owners can update only hotels and rooms they own.
- Booking dates are validated on the server, including past-date and overlap checks.
- Booking prices are calculated server-side.
- Only approved and active hotels are publicly listed.
- Secrets are loaded from environment variables and excluded from version control.
- CORS and security headers are configured by the API.

## Local setup

### Prerequisites

- Node.js 22 or later
- MongoDB
- Clerk application
- Stripe account
- Cloudinary account
- SMTP credentials

### 1. Clone and install

```bash
git clone https://github.com/Dyanesh-3/Hotel-Booking.git
cd Hotel-Booking
cd client && npm ci
cd ../server && npm ci
```

### 2. Configure environment variables

Copy the example files and fill in the values locally:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Never commit real credentials. The required variable names are documented in `client/.env.example` and `server/.env.example`.

### 3. Start the applications

In separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

The default development URLs are `http://localhost:3000` for the API and `http://localhost:5173` for the client.

## Docker

After configuring the environment files:

```bash
docker compose up --build
```

Stop the services with:

```bash
docker compose down
```

## Quality checks

Run the client checks:

```bash
cd client
npm run lint
npm run build
```

Run the server syntax check:

```bash
cd server
npm test
```

These checks also run automatically for pushes and pull requests through `.github/workflows/ci.yml`.

## API examples

- `GET /api/room` — list publicly available rooms
- `POST /api/bookings/check-availability` — validate dates and room availability
- `POST /api/bookings/create` — create a protected booking
- `GET /api/admin/hotels` — list hotels for administrators
- `PUT /api/admin/hotels/:id/approve` — approve a hotel as an administrator
- `POST /api/hotels` — submit a hotel as an owner

## Repository structure

```text
client/   React application and dashboards
server/   Express API, models, controllers, integrations, and middleware
.github/  Continuous integration workflows
```
