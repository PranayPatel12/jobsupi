# MERN Job-Seeker Guidance Portal (Prototype)

A seeker-focused portal that helps blue- and grey-collar job seekers discover suitable roles, shows a simple learning roadmap, and recommends jobs automatically based on profile.

## Requirements
- Node.js (16+ recommended)
- npm
- MongoDB locally running on default port (start `mongod`)

## Setup

1. Clone or copy files into `mern-job-portal_full` folder.

2. Start MongoDB locally (e.g., `mongod`).

3. **Backend**
```bash
cd backend
npm install
# copy .env.example to .env and update if needed
cp .env.example .env
npm run seed   # populate sample roles, roadmaps, jobs
npm run dev
```

4. **Frontend**
```bash
cd frontend
npm install
npm run dev
```

Open the frontend dev server (Vite will show the URL, typically http://localhost:5173). Backend runs on port 5000.

## What is included
- Conversational profile wizard (frontend)
- Rule-based role recommender (backend)
- Roadmap per role
- Job listing filter by role & location
- Seed data for roles, roadmaps, and jobs

## Next steps & improvements
- Add authentication and saved profiles
- Improve recommender with ML or OpenAI prompts
- Add employer/admin portal for posting jobs
- Add offline/low-bandwidth friendly UI (images, voice input)
