import Student from "../models/Student.js";
import Attendance from "../models/Attendance.js";
import { sendWhatsApp } from "./whatsappService.js";
import { sendEmail } from "./emailService.js";

export async function sendDailyNotifications() {
  try {
    console.log("📨 Sending daily attendance notifications…");

    const today = new Date().toISOString().split("T")[0];

    // Get today's attendance
    const attendanceRecords = await Attendance.find({ date: today });

    if (!attendanceRecords || attendanceRecords.length === 0) {
      console.log("⚠️ No attendance found for today.");
      return;
    }

    for (const record of attendanceRecords) {
      const student = await Student.findOne({ PRN: record.PRN });

      if (!student) continue;

      const summary = `
📚 *Sanjivani ERP Attendance Report*
👦 Student: ${student.name}
🆔 PRN: ${student.PRN}
📅 Date: ${record.date}

📘 Lectures Attended: ${record.presentLectures.join(", ")}
❌ Lectures Missed: ${record.absentLectures.join(", ")}

📝 Remarks: ${record.remarks || "No remarks"}
      `;

      // Send WhatsApp
      if (student.whatsapp) {
        await sendWhatsApp(student.whatsapp, summary);
      }

      // Send Email
      if (student.email) {
        await sendEmail(student.email, "Daily Attendance Report", summary);
      }
    }

    console.log("✅ Daily notifications sent successfully!");
  } catch (error) {
    console.error("❌ Error sending notifications:", error);
  }
}

