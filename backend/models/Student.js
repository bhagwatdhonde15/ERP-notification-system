import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  prn: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  department: {
    type: String,
    required: true,
    trim: true,
  },
  year: {
    type: String,
    required: true,
    trim: true,
  },
  division: {
    type: String,
    required: true,
    trim: true,
  },
  parentName: {
    type: String,
    required: true,
    trim: true,
  },
  parentMobile: {
    type: String,
    required: true,
    trim: true,
  },
  studentGmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  studentWhatsapp: {
    type: String,
    required: true,
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Student', studentSchema);

