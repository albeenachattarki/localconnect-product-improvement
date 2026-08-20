# LocalConnect

LocalConnect is a lightweight neighborhood platform for announcements, issue reporting, community events, and trusted local recommendations. This version audits the original product, removes the visible corporate-style task and leaderboard experience, and adds two features that better match resident needs.

## Features

| Feature | User value | Route |
|---|---|---|
| Neighborhood Feed | Share updates, notices, and announcements | `/feed` |
| Local Issues | Report and track problems in the neighborhood | `/issues` |
| Community Events | Coordinate cleanups, meetings, and gatherings | `/events` |
| Local Recommendations | Share trusted services and places | `/recommendations` |

## Run locally

```bash
cd server
npm install
npx prisma generate
# Set DATABASE_URL in server/.env
npm start
```

In another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend expects the API at `http://localhost:5000`. Update `client/src/services/api.js` for another deployment URL.

## Verification

```bash
npm --prefix client run build
node --check server/index.js
node --check server/controllers/community.js
node --check server/routes/community.js
(cd server && npx prisma generate)
```

See [`Changes.md`](./Changes.md) for the feature audit, reasoning, implementation details, and deployment checklist.
