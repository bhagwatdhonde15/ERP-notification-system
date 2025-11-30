import dotenv from "dotenv";
dotenv.config();

import { sendEmail } from "../services/emailService.js";

async function main() {
  console.log("SENDGRID_API_KEY =", process.env.SENDGRID_API_KEY);
  console.log("FROM =", process.env.SENDGRID_FROM_EMAIL);

  await sendEmail(
    "avpaithankar2000@gmail.com",
    "Test from Sanjivani ERP",
    "If you see this, SendGrid is working 🎉"
  );

  console.log("Done.");
}

main().catch(console.error);
