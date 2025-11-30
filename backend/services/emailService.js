import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';

dotenv.config();

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export const sendEmail = async (to, subject, html) => {
  if (!process.env.SENDGRID_API_KEY) {
    throw new Error('Email not configured. Please set SENDGRID_API_KEY');
  }

  try {
    const msg = {
      to,
      from: process.env.SENDGRID_FROM_EMAIL || 'adityapaithankar2000@gmail.com',
      subject,
      html,
    };

    const result = await sgMail.send(msg);

    return {
      success: true,
      messageId: result[0]?.headers['x-message-id'] || 'sent',
    };
  } catch (error) {
    console.error('Email send error:', error);
    return {
      success: false,
      error: error.message || 'Failed to send email',
    };
  }
};

export const buildAttendanceEmailHTML = (student, attendance) => {
  const { name, prn, department, year, division, studentGmail, studentWhatsapp } = student;
  const date = attendance.date;
  
  const presentCount = attendance.presents;
  const absentCount = attendance.absents;
  
  let lecturesHTML = '';
  attendance.lectures.forEach((lecture, index) => {
    const statusColor = lecture.status === 'PRESENT' ? '#10b981' : '#ef4444';
    const statusIcon = lecture.status === 'PRESENT' ? '✓' : '✗';
    lecturesHTML += `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${index + 1}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${lecture.subjectName}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; color: ${statusColor}; font-weight: bold;">
          ${statusIcon} ${lecture.status}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${lecture.remarks || '-'}</td>
      </tr>
    `;
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #b71c1c; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
        .footer { background-color: #f3f4f6; padding: 15px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; color: #6b7280; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th { background-color: #b71c1c; color: white; padding: 12px; text-align: left; }
        .summary { background-color: white; padding: 15px; border-radius: 8px; margin: 20px 0; }
        .summary-item { display: flex; justify-content: space-between; padding: 8px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Sanjivani University</h1>
          <p>Attendance Report</p>
        </div>
        <div class="content">
          <h2>Student Information</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>PRN:</strong> ${prn}</p>
          <p><strong>Department:</strong> ${department}</p>
          <p><strong>Year:</strong> ${year}</p>
          <p><strong>Division:</strong> ${division}</p>
          <p><strong>Email:</strong> ${studentGmail}</p>
          <p><strong>WhatsApp:</strong> ${studentWhatsapp}</p>
          
          <h2>Attendance Details - ${date}</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${lecturesHTML}
            </tbody>
          </table>
          
          <div class="summary">
            <h3>Summary</h3>
            <div class="summary-item">
              <span>Total Lectures:</span>
              <strong>${attendance.totalLectures}</strong>
            </div>
            <div class="summary-item">
              <span>Present:</span>
              <strong style="color: #10b981;">${presentCount}</strong>
            </div>
            <div class="summary-item">
              <span>Absent:</span>
              <strong style="color: #ef4444;">${absentCount}</strong>
            </div>
          </div>
        </div>
        <div class="footer">
          <p>This is an automated notification from Sanjivani University ERP System.</p>
          <p>Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

