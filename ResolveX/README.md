# ResolveX – Role-Based Smart Complaint Redressal System

A full-stack web application for handling complaints within an educational institution, featuring role-based access control (RBAC).

## Features

- **RBAC**: 4 Distinct Roles (Student, Teacher, Staff, Admin)
- **Authentication**: Custom Auth with Protected Routes
- **Complaint Management**: 
  - Students/Teachers: Create & track complaints
  - Staff: Manage department complaints & updates
  - Admin: Full oversight & management
- **Tech Stack**:
  - Client: React (Vite), Context API, Vanilla CSS
  - Server: Node.js, Express, In-Memory Data

## Setup Instructions

### Prerequisites
- Node.js installed

### 1. Backend Setup
```bash
cd server
npm install
node server.js
```
The server will run on `http://localhost:5000`.

### 2. Frontend Setup
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
The client will run on `http://localhost:5173`.

## Demo Credentials
(Password for all: `password123`)

- **Student**: student@resolvex.com
- **Teacher**: teacher@resolvex.com
- **Staff**: staff@resolvex.com (Department: Admin/IT)
- **Admin**: admin@resolvex.com

## Architecture
- **Monorepo**: `/client` and `/server`
- **Data**: Mock data in `server/src/data/` (resets on server restart)
