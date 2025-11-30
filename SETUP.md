# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm run install:all
```

Or manually:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sanjivani-erp
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-gmail-app-password
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

This will create:
- 4 students (Snehal, Bhagwat, Aditya, Manas)
- 2 users (Teacher and Admin)
- 6 lecture slots

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### 5. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Default Login Credentials

### Teacher
- Email: `teacher@sanjivani.edu.in`
- Password: `teacher123`

### Admin
- Email: `admin@sanjivani.edu.in`
- Password: `admin123`

## Features

### Teacher Portal
- Login and view dashboard
- Take attendance for all students
- View today's summary

### Admin Portal
- View dashboard with statistics
- View notification logs
- Filter logs by PRN, date, channel, and status

### Automated Notifications
- Daily cron job runs at 4:50 PM IST
- Sends WhatsApp to parent's mobile
- Sends email to student's Gmail
- Logs all notification attempts

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or update `MONGODB_URI` in `.env`
- For cloud MongoDB (Atlas), use connection string format:
  `mongodb+srv://username:password@cluster.mongodb.net/sanjivani-erp`

### Twilio WhatsApp Not Working
- Ensure you have a Twilio account with WhatsApp enabled
- Verify `TWILIO_WHATSAPP_FROM` is in correct format: `whatsapp:+14155238886`
- Check Twilio console for API credentials

### Gmail Not Sending Emails
- Enable "Less secure app access" or use App Password
- Generate App Password: Google Account → Security → 2-Step Verification → App Passwords
- Use the generated app password in `GMAIL_PASS`

### CORS Errors
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env` matches backend URL

## Production Deployment

1. Build frontend:
```bash
cd frontend
npm run build
```

2. Set production environment variables
3. Use PM2 or similar for backend process management
4. Configure reverse proxy (nginx) for frontend
5. Set up MongoDB replica set for production
6. Use environment-specific JWT secrets

