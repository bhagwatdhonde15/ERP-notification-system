import express from 'express';
import DailyAttendance from '../models/DailyAttendance.js';
import Student from '../models/Student.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Submit daily attendance (Teacher only)
router.post('/daily', authenticate, requireRole('TEACHER'), async (req, res) => {
  try {
    const { date, attendanceData } = req.body;

    if (!date || !attendanceData || !Array.isArray(attendanceData)) {
      return res.status(400).json({ error: 'Date and attendance data are required' });
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD' });
    }

    const results = [];

    for (const item of attendanceData) {
      const { prn, lectures } = item;

      if (!prn || !lectures || lectures.length !== 6) {
        results.push({ prn, error: 'Invalid data format' });
        continue;
      }

      // Calculate presents and absents
      const presents = lectures.filter(l => l.status === 'PRESENT').length;
      const absents = lectures.filter(l => l.status === 'ABSENT').length;

      try {
        const attendance = await DailyAttendance.findOneAndUpdate(
          { date, prn },
          {
            date,
            prn,
            lectures,
            totalLectures: 6,
            presents,
            absents,
          },
          { upsert: true, new: true }
        );

        results.push({ prn, success: true, attendance });
      } catch (error) {
        if (error.code === 11000) {
          // Duplicate key error
          results.push({ prn, error: 'Attendance already exists for this date' });
        } else {
          results.push({ prn, error: error.message });
        }
      }
    }

    res.json({ message: 'Attendance submitted', results });
  } catch (error) {
    console.error('Submit attendance error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get attendance for a student (optional date filter)
router.get('/:prn', authenticate, async (req, res) => {
  try {
    const { prn } = req.params;
    const { date } = req.query;

    const query = { prn };
    if (date) {
      query.date = date;
    }

    const attendance = await DailyAttendance.find(query).sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    console.error('Get attendance error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all students (for attendance form)
router.get('/students/list', authenticate, requireRole('TEACHER'), async (req, res) => {
  try {
    const students = await Student.find({ isActive: true }).sort({ name: 1 });
    res.json(students);
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

