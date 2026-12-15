import { appendFile } from "node:fs/promises";

const LOG_FILE_PATH = "src/data/activity.log";

export async function logActivity(message: string): Promise<void> {
  try {
    const timestamp = new Date().toISOString();

    await appendFile(LOG_FILE_PATH, `[${timestamp}] ${message}\n`, "utf8");
  } catch (error) {
    console.error("Error logging activity:", error);
  }
}
