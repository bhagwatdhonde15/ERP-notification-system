import express from 'express';
import NotificationLog from '../models/NotificationLog.js';
import DailyAttendance from '../models/DailyAttendance.js';
import Student from '../models/Student.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and ADMIN role
router.use(authenticate);
router.use(requireRole('ADMIN'));

// Get notification logs
router.get('/logs', async (req, res) => {
  try {
    const { prn, date, channel, status } = req.query;
    
    const query = {};
    if (prn) query.prn = prn;
    if (date) query.date = date;
    if (channel) query.channel = channel;
    if (status) query.status = status;

    const logs = await NotificationLog.find(query)
      .sort({ createdAt: -1 })
      .limit(1000);
    
    res.json(logs);
  } catch (error) {
    console.error('Get logs error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const totalStudents = await Student.countDocuments({ isActive: true });
    
    const todayAttendance = await DailyAttendance.find({ date: today });
    const totalPresentToday = todayAttendance.reduce((sum, att) => sum + att.presents, 0);
    
    const notificationsToday = await NotificationLog.countDocuments({
      date: today,
      status: 'SENT',
    });

    res.json({
      totalStudents,
      totalPresentToday,
      notificationsSentToday: notificationsToday,
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all attendance records
router.get('/attendance', async (req, res) => {
  try {
    const { date, prn } = req.query;
    
    const query = {};
    if (date) query.date = date;
    if (prn) query.prn = prn;

    const attendance = await DailyAttendance.find(query)
      .populate('prn', 'name prn department year division')
      .sort({ date: -1 })
      .limit(500);
    
    res.json(attendance);
  } catch (error) {
    console.error('Get attendance error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

