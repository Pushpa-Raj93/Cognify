# COGNIFY: Academic Stress Recommendation System

A context-aware academic stress monitoring and recommendation system for students.

## Tech Stack
- **Frontend**: React.js (Vite), Recharts, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT & Bcrypt

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not exists) with:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/cognify
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:5173`.

## Features
- **User Authentication**: Secure Login/Signup for students.
- **Daily Check-in**: Input sleep, study hours, workload, and mood.
- **Stress Analysis**: Rule-based engine calculates stress score (0-100).
- **Smart Recommendations**: Context-aware tips for sleep, study, and relaxation.
- **Dashboard**: Visual trends of stress vs sleep over time.
- **Privacy**, Data is stored securely.

## Demo Flow
1. **Register** a new user.
2. **Login** to access the dashboard.
3. Go to **Daily Check-in** and submit your day's data.
4. View your **Dashboard** to see the stress score and chart.
5. Check **Tips** for personalized advice and a generated schedule.
