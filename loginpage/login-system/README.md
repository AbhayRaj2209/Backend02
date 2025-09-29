# Login System

Monorepo with a backend (MongoDB or PostgreSQL) and a Vite React frontend.

## Prerequisites
- Node.js 18+
- npm
- Either MongoDB Atlas URI or a PostgreSQL database URL

## Environment Variables
Create ackend/.env based on ackend/.env.example:

`env
EMAIL_USER=
EMAIL_PASS=
MONGO_URI=
DATABASE_URL=
NODE_ENV=development
PORT=5000
`

- Use MONGO_URI with ackend/server.js (MongoDB)
- Use DATABASE_URL with ackend/serverPG.js (PostgreSQL)

Gmail accounts may require an App Password or enabling less secure app access.

## Run Backend
`ash
# PostgreSQL version
cd backend
npm install
node serverPG.js
# or MongoDB version
node server.js
`
Backend runs on http://localhost:5000

## Run Frontend
`ash
cd frontend
npm install
npm run dev
`
Frontend runs on the URL Vite shows (usually http://localhost:5173).

## Notes
- Do NOT commit .env files. .env is already gitignored.
- If you accidentally commit secrets, rotate them and contact the provider.
