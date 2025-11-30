import mongoose from 'mongoose';

const lectureSlotSchema = new mongoose.Schema({
  slotNumber: {
    type: Number,
    required: true,
    min: 1,
    max: 6,
  },
  subjectName: {
    type: String,
    required: true,
    trim: true,
  },
  startTime: {
    type: String,
    required: true,
    default: '10:00',
  },
}, {
  timestamps: true,
});

// Create default lecture slots if they don't exist
lectureSlotSchema.statics.initializeSlots = async function() {
  const count = await this.countDocuments();
  if (count === 0) {
    const defaultSlots = [
      { slotNumber: 1, subjectName: 'Python Programming', startTime: '10:00' },
      { slotNumber: 2, subjectName: 'ADP', startTime: '10:00' },
      { slotNumber: 3, subjectName: 'Applied Science', startTime: '10:00' },
      { slotNumber: 4, subjectName: 'DTIL', startTime: '10:00' },
      { slotNumber: 5, subjectName: 'Library', startTime: '10:00' },
      { slotNumber: 6, subjectName: 'Tutorial', startTime: '10:00' },
    ];
    await this.insertMany(defaultSlots);
    console.log('✅ Default lecture slots initialized');
  }
};

export default mongoose.model('LectureSlot', lectureSlotSchema);

