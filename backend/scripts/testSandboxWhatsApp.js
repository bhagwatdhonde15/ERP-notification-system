import dotenv from "dotenv";
dotenv.config();

import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappFrom = process.env.TWILIO_WHATSAPP_FROM;

const client = twilio(accountSid, authToken);

(async () => {
  console.log("=== TWILIO SANDBOX DEBUG ===");
  console.log("SID =", accountSid);
  console.log("TOKEN =", authToken ? "LOADED" : "MISSING");
  console.log("FROM =", whatsappFrom);
  console.log("=============================");

  try {
    const msg = await client.messages.create({
      from: whatsappFrom,      // must be whatsapp:+14155238886
      to: "whatsapp:+919226877510", // YOUR number
      body: "Hello from Twilio Sandbox 🎉 This message proves WhatsApp is working!",
    });

    console.log("✔ WhatsApp sent! SID:", msg.sid);
  } catch (err) {
    console.error("❌ WhatsApp Error:", err);
  }
})();
