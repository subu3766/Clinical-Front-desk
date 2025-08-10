# Front Desk System at a Clinic

This repository contains a full-stack scaffold for **Front Desk System at a Clinic**:
- Backend: NestJS (TypeScript) + TypeORM + MySQL + JWT authentication
- Frontend: Next.js + Tailwind CSS

This is a development-ready scaffold. To run the project locally you'll need Node.js and MySQL installed.

Features implemented (scaffold & working API stubs):
- User authentication (JWT)
- Doctor management (CRUD)
- Queue management for walk-ins (assign queue numbers, update status)
- Appointment booking, rescheduling, canceling
- Simple attractive Next.js + Tailwind UI for front desk staff

This project was generated using the specification you provided in **Front Desk System at a Clinic.pdf**. fileciteturn0file0

## Quick start (developer)

### Backend
1. `cd backend`
2. `npm install`
3. Create a MySQL database and update `ormconfig.json` / `.env` as needed.
4. `npm run start:dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:3000`

Notes:
- This scaffold provides fully typed TypeORM entities and controllers; you may need to run migrations or enable `synchronize: true` for quick testing.
- Replace JWT secret in `.env` before production.

Enjoy! — Senior Fullstack Dev
