import cron from "node-cron";
import { sendDailyNotifications } from "./notificationService.js";

// Runs every day at 4:50 PM IST
export function startCronJob() {
  console.log("⏳ Cron job initialized…");

  // 16:50 India time daily
  cron.schedule("50 16 * * *", async () => {
    console.log("🕐 Cron job triggered at 4:50 PM IST");
    await sendDailyNotifications();
  });

  console.log("✔ Cron job scheduled for 4:50 PM IST daily");
}


