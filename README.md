# Sanjivani ERP Notifications System

A complete full-stack ERP system for managing student attendance and automated notifications via WhatsApp and Email.

## 🏗️ Architecture

- **Backend**: Node.js + Express + MongoDB + JWT
- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Notifications**: Twilio WhatsApp API + Nodemailer (Gmail SMTP)
- **Scheduling**: node-cron (Daily 4:50 PM IST)

## 📁 Project Structure

```
sanjivani-erp-notifications/
├── backend/          # Express API server
├── frontend/         # React application
├── package.json      # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or cloud instance)
- Twilio Account (for WhatsApp)
- Gmail App Password (for email)

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Set up environment variables:

**Backend (.env)**:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sanjivani-erp
JWT_SECRET=your-super-secret-jwt-key-change-this
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-app-password
```

**Frontend (.env)**:
```env
VITE_API_URL=http://localhost:5000/api
```

### Running the Application

1. Start MongoDB (if running locally)

2. Start backend:
```bash
npm run dev:backend
```

3. Start frontend (in a new terminal):
```bash
npm run dev:frontend
```

4. Access the application:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

## 👤 Default Users

### Teacher
- Email: `teacher@sanjivani.edu.in`
- Password: `teacher123`

### Admin
- Email: `admin@sanjivani.edu.in`
- Password: `admin123`

## 📋 Features

- ✅ Role-based authentication (Teacher/Admin)
- ✅ Daily attendance management
- ✅ Automated WhatsApp notifications to parents
- ✅ Automated email notifications to students
- ✅ Notification logs tracking
- ✅ Real-time dashboard analytics

## 🔔 Notification Schedule

Notifications are automatically sent daily at **4:50 PM IST** via cron job.

## 🛠️ Tech Stack

### Backend
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- node-cron
- Twilio SDK
- Nodemailer

### Frontend
- React 18
- Vite
- TypeScript
- Tailwind CSS
- React Router v6
- Context API
- Axios

## 📝 License

ISC

