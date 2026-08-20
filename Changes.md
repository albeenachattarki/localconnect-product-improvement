# LocalConnect Product Improvement

## Product Audit

LocalConnect is intended for residents who want a lightweight way to communicate, report neighborhood problems, and coordinate local activities. The existing Feed and Issues features align directly with that purpose: the Feed supports announcements and the Issues workflow supports reporting and tracking problems such as broken streetlights or overflowing bins.

The existing Tasks and Leaderboard features were the least aligned. Tasks used workplace language such as “Assign a Task” and “Assigned To,” which makes the product feel like a corporate project-management tool rather than a resident-led community. Leaderboard and activity-score concepts introduce competition and performance measurement where the product’s stated goal is simple communication and coordination. The underlying task model is retained for database compatibility, but both productivity-oriented features were removed from the visible navigation and application routes. The API remains available temporarily so existing data can be migrated without a breaking database deletion.

## New Features

### 1. Community Events

Residents can publish an event with a title, description, date, and location. The feature is available at `/events`, uses the backend endpoints `GET /community/events` and `POST /community/events`, and is stored in the Prisma `Event` model. Events directly support cleanups, gatherings, meetings, and other activities that help neighbors coordinate in the real world.

### 2. Local Recommendations

Residents can recommend a trusted local service or place by providing a name, category, and explanation. The feature is available at `/recommendations`, uses `GET /community/recommendations` and `POST /community/recommendations`, and is stored in the Prisma `Recommendation` model. This helps neighbors discover useful local knowledge instead of measuring one another’s productivity.

## Implementation Details

The two features use the existing Express, Prisma, React, React Router, and Axios structure. Backend validation rejects incomplete submissions with a `400` response. The frontend resets forms after a successful submission, reloads the list, and displays a user-facing message when an API request fails. Seed data now includes two events and two local recommendations for a realistic first-run experience.

## Verification

The frontend production build succeeds with `npm --prefix client run build`. The backend entrypoint, feature controllers, and feature routes pass Node syntax checks. Prisma Client generation succeeds with `npx prisma generate`.

## Deployment

- **Frontend Deployment Link:** To be added after deployment through Vercel or Netlify.
- **Backend Deployment Link:** To be added after deployment through Render or Railway.
- **Local frontend:** `cd client && npm run dev`
- **Local backend:** `cd server && npm start`

The backend reads `DATABASE_URL` from the environment through `prisma.config.ts`; no database credentials are committed to the repository.
