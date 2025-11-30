import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema({
  PRN: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  presentLectures: {
    type: [String], // e.g. ["Python", "ADP"]
    default: [],
  },
  absentLectures: {
    type: [String], // e.g. ["DTIL"]
    default: [],
  },
  remarks: {
    type: String,
    default: "",
  }
});

export default mongoose.model("Attendance", AttendanceSchema);
