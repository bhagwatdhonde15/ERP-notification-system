import mongoose from 'mongoose';

const notificationLogSchema = new mongoose.Schema({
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
  channel: {
    type: String,
    enum: ['WHATSAPP', 'EMAIL'],
    required: true,
  },
  status: {
    type: String,
    enum: ['PENDING', 'SENT', 'FAILED'],
    default: 'PENDING',
  },
  payload: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  responseMeta: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
}, {
  timestamps: true,
});

export default mongoose.model('NotificationLog', notificationLogSchema);

