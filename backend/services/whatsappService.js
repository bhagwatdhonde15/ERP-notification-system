import dotenv from "dotenv";
dotenv.config();

import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappFrom = process.env.TWILIO_WHATSAPP_FROM;
const templateSid = process.env.TWILIO_TEMPLATE_SID;

const client = twilio(accountSid, authToken);

export async function sendWhatsApp(to, date, time) {
  try {
    console.log("=== TWILIO TEMPLATE DEBUG ===");
    console.log("SID =", accountSid);
    console.log("TOKEN =", authToken ? "LOADED" : "MISSING");
    console.log("FROM =", whatsappFrom);
    console.log("TEMPLATE SID =", templateSid);
    console.log("=============================");

    const response = await client.messages.create({
      from: whatsappFrom,
      contentSid: templateSid,
      contentVariables: JSON.stringify({
        "1": date,
        "2": time
      }),
      to: `whatsapp:${to}`
    });

    console.log("✔ WhatsApp Sent:", response.sid);
  } catch (error) {
    console.error("❌ WhatsApp Error:", error);
  }
}



