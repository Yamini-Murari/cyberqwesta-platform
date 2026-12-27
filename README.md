# CyberQwesta

A gamified cybersecurity learning arena with interactive missions, phishing/message analysis, an AI CyberBuddy assistant, and a live leaderboard.

## Live Demo

- **Frontend**: [https://cyberqwesta-frontend.onrender.com](https://cyberqwesta-frontend.onrender.com)
- **Backend API**: [https://cyberqwesta-backend.onrender.com](https://cyberqwesta-backend.onrender.com)

> **Note:** Hosted on Render's free tier — the backend may take ~50 seconds to wake up on the first request after inactivity.

## Tech Stack

- **Frontend**: React 19, Vite, React Router, React Toastify
- **Backend**: Java 17, Spring Boot 3.2, Spring Data JPA
- **Database**: PostgreSQL (Production on Render) / H2 (Local development)

## Local Development

### Backend
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
Runs on `http://localhost:8080` using a local H2 file database.

### Frontend
```powershell
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## Deployment

Configured for one-click deployment on [Render](https://render.com/) via `render.yaml` (PostgreSQL database + Dockerized Spring Boot backend + Vite static site).
