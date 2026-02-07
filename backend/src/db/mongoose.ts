import mongoose from "mongoose";
import { logger } from "@core/logger/logger.js";

export async function connectToDatabase(uri: string) {
  try {
    await mongoose.connect(uri);
    logger.info({ message: "Connected to MongoDB", uri: uri.replace(/\/\/.*@/, "//<credentials>@") });
  } catch (err) {
    logger.error({ message: "Failed to connect to MongoDB", err });
    throw err;
  }
}

export async function disconnectDatabase() {
  try {
    await mongoose.disconnect();
    logger.info({ message: "Disconnected from MongoDB" });
  } catch (err) {
    logger.error({ message: "Failed to disconnect from MongoDB", err });
  }
}
