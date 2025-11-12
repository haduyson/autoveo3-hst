import winston from 'winston';
import path from 'path';
import { app } from 'electron';
import fs from 'fs';

const logsDir = path.join(app.getPath('userData'), 'logs');

// Ensure logs directory exists
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

export class Logger {
  private logger: winston.Logger;
  private context: string;

  constructor(context: string) {
    this.context = context;
    
    this.logger = winston.createLogger({
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json()
      ),
      defaultMeta: { service: context },
      transports: [
        // Write all logs to console
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          ),
        }),
        // Write all logs to file
        new winston.transports.File({
          filename: path.join(logsDir, 'error.log'),
          level: 'error',
          maxsize: 5242880, // 5MB
          maxFiles: 5,
        }),
        new winston.transports.File({
          filename: path.join(logsDir, 'combined.log'),
          maxsize: 5242880, // 5MB
          maxFiles: 5,
        }),
      ],
    });
  }

  info(message: string, meta?: any) {
    this.logger.info(`[${this.context}] ${message}`, meta);
  }

  warn(message: string, meta?: any) {
    this.logger.warn(`[${this.context}] ${message}`, meta);
  }

  error(message: string, error?: any) {
    this.logger.error(`[${this.context}] ${message}`, { error: error?.message || error });
  }

  debug(message: string, meta?: any) {
    this.logger.debug(`[${this.context}] ${message}`, meta);
  }

  success(message: string, meta?: any) {
    this.logger.info(`[${this.context}] ✓ ${message}`, meta);
  }
}
