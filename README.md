# Application Tracking System

Application Tracking System is a full-stack hiring workflow app for posting jobs, collecting candidate applications, assigning recruiters, and tracking shortlisted candidates. It supports multiple user roles so each person sees the dashboard and actions that match their work.

The project was originally built as a MERN-style app. It now also includes a local JSON database mode, so it can run without a MongoDB connection string.

## Features

- User registration and login
- Role-based navigation and dashboards
- Employer job posting form
- Employer job management table with edit and delete actions
- Public job listing page
- Candidate job details and application flow
- Coordinator dashboard for reviewing jobs and assigning recruiters
- Recruiter dashboard for reviewing candidates
- Shortlisted candidate views
- Resume upload endpoint
- Local persistent JSON database for development
- Optional MongoDB support through Mongoose

## User Roles

### Candidate

- View all posted jobs
- Open job details
- Apply to jobs
- View candidate dashboard

### Employer

- Create job posts
- Add R1 application questions
- View all posted jobs in the employer dashboard
- Edit and delete jobs
- View shortlisted candidates

### Coordinator

- Review jobs
- Assign recruiters
- View candidates and hiring workflow status

### Recruiter

- Review assigned candidates
- Submit recruiter feedback
- Shortlist or reject candidates

## Tech Stack

### Frontend

- React 18
- React Router
- React Hook Form
- Tailwind CSS
- Boxicons
- React Toastify
- Create React App

### Backend

- Node.js
- Express
- Mongoose
- JSON Web Token authentication
- bcryptjs password hashing
- Multer for file upload routes
- dotenv for environment configuration

### Database

- Local JSON database for development: `server/data/local-db.json`
- Optional MongoDB through `MONGODB_URL`

## Project Structure

```text
application-tracking-system-main/
  client/                 React frontend
  server/                 Express backend
  server/config/          Database connection and local DB helper
  server/controllers/     API request handlers
  server/models/          User, Job, Application, Recruiter models
  server/routes/          API routes
  Screenshots/            Project screenshots
```

## Environment Files

The server uses `server/.env`.

```env
PORT=8080
DB_MODE=local
JWT_SECRET=atsjwtkey
```

Use local JSON database mode when you do not have MongoDB:

```env
DB_MODE=local
```

Use MongoDB mode when you have a connection string:

```env
PORT=8080
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

The client uses `client/.env`.

```env
PORT=3001
GENERATE_SOURCEMAP=false
DISABLE_ESLINT_PLUGIN=true
```

## Installation

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd client
npm install
```

## Running the Project

Start the backend API:

```bash
cd server
npm start
```

The backend runs at:

```text
http://localhost:8080
```

Start the frontend:

```bash
cd client
npm start
```

The frontend runs at:

```text
http://localhost:3001
```

## Common App Flow

1. Open `http://localhost:3001`.
2. Register a user and choose a role.
3. Login with that user.
4. Employers can post jobs from the Post Job page.
5. Candidates can view posted jobs from All Jobs.
6. Coordinators and recruiters can use their dashboards for review workflows.

## API Overview

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/validuser`

### Jobs

- `GET /jobs/all-jobs`
- `POST /jobs/post-job`
- `GET /jobs/current-job/:id`
- `PUT /jobs/update-job/:id`
- `DELETE /jobs/delete-job/:id`

### Users

- `GET /users/all-users`
- `GET /users/user/:id`
- `PUT /users/update-user/:id`

### Applications

- `GET /application/all-application`
- `GET /application/current-application/:id`
- `POST /application/post-application`

### Recruiters

- `GET /recruiter/all-recruiter`
- `POST /recruiter/post-recruiter`

## Notes

- The app can run without MongoDB because local mode stores data in `server/data/local-db.json`.
- Empty job pages are expected until an employer posts jobs.
- The frontend calls the backend at `http://localhost:8080`.
- The local database file is for development only, not production.

## Screenshots

Screenshots are available in the `Screenshots/` folder.

## Author

Original project by `nikhilmalakar`, updated for local development and working role-based flows.
