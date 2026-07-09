# Application Tracking System Client

This folder contains the React frontend for the Application Tracking System.

## What It Does

The client provides the browser UI for:

- Home page and public job listings
- Login and registration
- Role-based navigation
- Employer job posting and job management
- Candidate job viewing and application pages
- Coordinator review pages
- Recruiter review pages
- Shortlisted candidate screens

## Built With

- React 18
- React Router
- React Hook Form
- Tailwind CSS
- Boxicons
- React Toastify
- Create React App

## Environment

The frontend uses `client/.env`.

```env
PORT=3001
GENERATE_SOURCEMAP=false
DISABLE_ESLINT_PLUGIN=true
```

The app expects the backend API to run at:

```text
http://localhost:8080
```

## Install

```bash
npm install
```

## Run

```bash
npm start
```

Open:

```text
http://localhost:3001
```

## Build

```bash
npm run build
```

The production build is generated in:

```text
client/build
```

## Main Routes

- `/` - home page
- `/login` - login page
- `/signup` - registration page
- `/all-posted-jobs` - public job listings
- `/current-job/:id` - job details
- `/post-job` - employer job posting form
- `/all-jobs` - employer job dashboard
- `/coordinator/review` - coordinator dashboard
- `/recruiter/review` - recruiter dashboard
- `/my-jobs` - candidate dashboard

## Role Redirects

After login, users are redirected based on their role:

- Employer: `/all-jobs`
- Coordinator: `/coordinator/review`
- Recruiter: `/recruiter/review`
- Candidate: `/my-jobs`
