import fs from "fs";
import path from "path";
import winston from "winston";
import {ENV, envConfig} from "../config/env.js"

export function createLog(testname) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const logDir = path.join(process.cwd(), "Logs");

  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  const safeTestName = testname.replace(/\s+/g, "_");
  const filePath = path.join(logDir, `${ENV}_${safeTestName}_${timestamp}.log`);

  const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
      winston.format.errors({ stack: true }), // required
      winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
      winston.format.printf(({ timestamp, level, message, stack }) => {
        return stack
          ? `[${timestamp}] [${level.toUpperCase()}] ${message}\n${stack}`
          : `[${timestamp}] [${level.toUpperCase()}] ${message}`;
      })
    ),

    transports: [
      new winston.transports.File({ filename: filePath }),
      new winston.transports.File({
        filename: path.join(logDir, `${ENV}_full-run.log`),
      }),
      new winston.transports.Console(),
    ],
  })

  return { logger, filePath };
}