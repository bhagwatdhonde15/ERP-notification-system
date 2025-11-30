import mongoose from 'mongoose';

const lectureSchema = new mongoose.Schema({
  slotNumber: {
    type: Number,
    required: true,
  },
  subjectName: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['PRESENT', 'ABSENT'],
    required: true,
  },
  remarks: {
    type: String,
    default: '',
  },
}, { _id: false });

const dailyAttendanceSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
    match: /^\d{4}-\d{2}-\d{2}$/,
  },
  prn: {
    type: String,
    required: true,
    ref: 'Student',
  },
  lectures: {
    type: [lectureSchema],
    required: true,
    validate: {
      validator: function(v) {
        return v.length === 6;
      },
      message: 'Must have exactly 6 lectures',
    },
  },
  totalLectures: {
    type: Number,
    default: 6,
  },
  presents: {
    type: Number,
    default: 0,
  },
  absents: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Unique index on date and prn
dailyAttendanceSchema.index({ date: 1, prn: 1 }, { unique: true });

export default mongoose.model('DailyAttendance', dailyAttendanceSchema);

