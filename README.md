# Hospital Management System

## Overview

This repository contains a simple Hospital Management System with a Node.js + Express backend and a static HTML/CSS/JavaScript frontend.

The backend stores doctor records in MongoDB and exposes REST endpoints for doctors, patients, and appointments. The frontend provides a dashboard for adding doctors, registering patients, booking appointments, and viewing doctor data.

## Project Structure

- `backend/`
  - `server.js` - Express server and MongoDB connection.
  - `package.json` - backend package configuration and scripts.
  - `models/` - Mongoose schemas for `doctor`, `patient`, and `appointment`.
  - `routes/` - API route handlers for doctors, patients, and appointments.
- `frontend/index.html/index.html` - single-page frontend UI for the management dashboard.

## Features

- Add doctor records via `POST /api/doctors/add`
- Retrieve all doctors with `GET /api/doctors`
- Patient and appointment models/routes are included in the backend
- Frontend dashboard supports:
  - Add doctor
  - Register patient (demo mode in UI)
  - Book appointment (demo mode in UI)
  - View doctor list

## Requirements

- Node.js 18+ or equivalent
- npm
- MongoDB running locally at `mongodb://127.0.0.1:27017/hospitalDB`

## Setup

1. Open a terminal and navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start MongoDB if it is not already running.

4. Start the backend server:

```bash
npm start
```

or during development:

```bash
npm run dev
```

5. Open the frontend file in your browser:

- `frontend/index.html/index.html`

> The frontend expects the backend API at `http://localhost:5000`.

## Backend API Endpoints

- `POST /api/doctors/add` — Add a new doctor
- `GET /api/doctors` — List all doctors

Additional backend routes are available in the code but not mounted in `server.js` by default:

- `POST /api/patients/add`
- `GET /api/patients`
- `POST /api/appointments/add`
- `GET /api/appointments`

## Notes

- The current server implementation mounts only the doctor routes.
- Patient registration and appointment booking are implemented in the frontend as demo actions.
- To enable patient and appointment APIs, import and mount `patientRoutes` and `appointmentRoutes` in `backend/server.js`.

## Future Improvements

- Add full frontend integration for patients and appointments
- Add authentication and authorization
- Add validation and error handling
- Use a front-end framework for a richer UI

## License

This project is released under the ISC License.
