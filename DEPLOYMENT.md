# TaskFlow Deployment Instructions

TaskFlow is a modern, production-ready Full Stack SaaS Application for Task Management with intelligent reminders.

## Prerequisites
- Docker Engine & Docker Compose
- Or: Node.js 18+ and PostgreSQL installed locally

## Quick Deployment (Docker Compose)
The easiest way to get the entire application up and running is to use the provided `docker-compose.yml` file.

1. Ensure Docker is running.
2. In the `taskflow` root directory, create a `.env` file (optional, checks defaults if not supplied) with SMTP configurations for emails:
   ```env
   SMTP_HOST=smtp.ethereal.email
   SMTP_PORT=587
   SMTP_USER=your_smtp_user
   SMTP_PASS=your_smtp_pass
   JWT_SECRET=production_super_secret_jwt
   ```
3. Run the following command to build and start containers:
   ```bash
   docker-compose up --build -d
   ```
4. Perform Database migrations (Inside the backend container):
   ```bash
   docker-compose exec backend npm run prisma:migrate
   ```
5. **Access the application**: Open your browser at `http://localhost:3000`

## Manual Deployment

### Backend
1. `cd backend`
2. `npm install`
3. Setup `.env` file for backend containing `DATABASE_URL` for your postgres setup, and JWT + SMTP configs.
4. `npm run prisma:generate`
5. `npm run prisma:migrate`
6. `npm start` (Runs on `http://localhost:5000`)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run build`
4. `npm start` (Runs on `http://localhost:3000`)

Enjoy managing your tasks efficiently with TaskFlow!
