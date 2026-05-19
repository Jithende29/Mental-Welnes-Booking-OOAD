# Mental Wellness Counselling System

A complete web application for mental wellness counselling with React frontend and Node.js backend.

## Features

- User authentication (Login/Register)
- Dashboard with session statistics
- Counsellor listings with booking
- Appointment management
- User profile management
- About and support page

## Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Plain CSS with dark purple theme
- Glassmorphism UI

### Backend
- Node.js + Express
- CORS
- In-memory data storage

## Setup Instructions

### Prerequisites
- Node.js installed
- npm or yarn

### Installation

1. Clone or download the project

2. Install frontend dependencies:
   ```
   cd mental-wellness-counselling
   npm install
   ```

3. Install backend dependencies:
   ```
   cd backend
   npm install
   cd ..
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   node server.js
   ```
   The backend will run on http://localhost:5000

2. Start the frontend (in a new terminal):
   ```
   npm run dev
   ```
   The frontend will run on http://localhost:5173

### Usage

- Open http://localhost:5173 in your browser
- Register a new account or login with existing credentials
- Explore the dashboard, book sessions, manage appointments, etc.

## Project Structure

```
mental-wellness-counselling/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   └── Sidebar.css
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Counsellors.jsx
│   │   ├── BookSession.jsx
│   │   ├── Appointments.jsx
│   │   ├── Profile.jsx
│   │   ├── AboutSupport.jsx
│   │   └── *.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── server.js
│   └── package.json
├── package.json
└── README.md
```

## Default Credentials

- Email: user@gmail.com
- Password: password
