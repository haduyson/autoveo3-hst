import { getDatabase } from './database';
import { LogEntry } from '@shared/types';
import { nanoid } from 'nanoid';
import { Logger as WinstonLogger } from './logger';
import { mainWindow } from '../index';

const logger = new WinstonLogger('LogService');

export class LogService {
  static async add(data: { level: 'info' | 'warning' | 'error' | 'success'; message: string; details?: any }): Promise<LogEntry> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const logEntry: LogEntry = {
        id: nanoid(),
        timestamp: new Date(now),
        level: data.level,
        message: data.message,
        details: data.details,
      };

      const stmt = db.prepare(`
        INSERT INTO logs (id, timestamp, level, message, details, createdAt)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        logEntry.id,
        now,
        logEntry.level,
        logEntry.message,
        JSON.stringify(logEntry.details || null),
        now
      );

      // Send to renderer
      if (mainWindow) {
        mainWindow.webContents.send('log:update', logEntry);
      }

      return logEntry;
    } catch (error) {
      logger.error('Failed to add log', error);
      throw error;
    }
  }

  static async getAll(): Promise<LogEntry[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM logs ORDER BY timestamp DESC LIMIT 1000');
      const rows = stmt.all() as any[];

      return rows.map(row => ({
        id: row.id,
        timestamp: new Date(row.timestamp),
        level: row.level,
        message: row.message,
        details: JSON.parse(row.details || 'null'),
      }));
    } catch (error) {
      logger.error('Failed to get logs', error);
      throw error;
    }
  }

  static async clear(): Promise<boolean> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('DELETE FROM logs');
      stmt.run();

      logger.success('Logs cleared');
      return true;
    } catch (error) {
      logger.error('Failed to clear logs', error);
      throw error;
    }
  }
}
