import { getDatabase } from './database';
import { AppSettings } from '@shared/types';
import { DEFAULT_SETTINGS } from '@shared/constants';
import { Logger } from './logger';

const logger = new Logger('SettingsService');

export class SettingsService {
  static async get(): Promise<AppSettings> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM settings WHERE id = 1');
      const row = stmt.get() as any;

      if (!row) {
        // Initialize default settings
        return this.initialize();
      }

      return this.mapRowToSettings(row);
    } catch (error) {
      logger.error('Failed to get settings', error);
      throw error;
    }
  }

  static async update(data: Partial<AppSettings>): Promise<AppSettings> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      // Check if settings exist
      const existing = db.prepare('SELECT id FROM settings WHERE id = 1').get();

      if (!existing) {
        // Create new settings
        return this.initialize(data);
      }

      const updates: string[] = [];
      const values: any[] = [];

      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          updates.push(`${key} = ?`);
          if (key === 'geminiApiKeys') {
            values.push(JSON.stringify(value));
          } else {
            values.push(value);
          }
        }
      });

      if (updates.length === 0) {
        return this.get();
      }

      updates.push('updatedAt = ?');
      values.push(now);

      const stmt = db.prepare(`
        UPDATE settings SET ${updates.join(', ')} WHERE id = 1
      `);

      stmt.run(...values);

      logger.success('Settings updated');
      return this.get();
    } catch (error) {
      logger.error('Failed to update settings', error);
      throw error;
    }
  }

  private static async initialize(overrides?: Partial<AppSettings>): Promise<AppSettings> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const settings = {
        ...DEFAULT_SETTINGS,
        ...overrides,
      };

      const stmt = db.prepare(`
        INSERT INTO settings (
          id, chromeProfilePath, geminiApiKeys, openaiApiKey,
          WAIT_GEN_VIDEO, WAIT_GEN_IMAGE, WAIT_IF_ERROR, WAIT_DOW_VIDEO,
          WAIT_RESEND_VIDEO, WAIT_RESEND_IMAGE, WAIT_RANDOM_VIDEO, WAIT_RANDOM_IMAGE,
          NUMBER_REQUEST_DOW, SHORT_WORKFLOW_NAME, SHORT_VIDEO_NAME, SHORT_IMAGE_NAME,
          promptMode, downloadMode, activeProfileId, updatedAt
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        settings.chromeProfilePath || '',
        JSON.stringify(settings.geminiApiKeys),
        settings.openaiApiKey || '',
        settings.WAIT_GEN_VIDEO,
        settings.WAIT_GEN_IMAGE,
        settings.WAIT_IF_ERROR,
        settings.WAIT_DOW_VIDEO,
        settings.WAIT_RESEND_VIDEO,
        settings.WAIT_RESEND_IMAGE,
        settings.WAIT_RANDOM_VIDEO,
        settings.WAIT_RANDOM_IMAGE,
        settings.NUMBER_REQUEST_DOW,
        settings.SHORT_WORKFLOW_NAME,
        settings.SHORT_VIDEO_NAME,
        settings.SHORT_IMAGE_NAME,
        settings.promptMode,
        settings.downloadMode,
        settings.activeProfileId || null,
        now
      );

      logger.success('Settings initialized');
      return this.get();
    } catch (error) {
      logger.error('Failed to initialize settings', error);
      throw error;
    }
  }

  private static mapRowToSettings(row: any): AppSettings {
    return {
      chromeProfilePath: row.chromeProfilePath || '',
      geminiApiKeys: JSON.parse(row.geminiApiKeys || '[]'),
      openaiApiKey: row.openaiApiKey || '',
      WAIT_GEN_VIDEO: row.WAIT_GEN_VIDEO,
      WAIT_GEN_IMAGE: row.WAIT_GEN_IMAGE,
      WAIT_IF_ERROR: row.WAIT_IF_ERROR,
      WAIT_DOW_VIDEO: row.WAIT_DOW_VIDEO,
      WAIT_RESEND_VIDEO: row.WAIT_RESEND_VIDEO,
      WAIT_RESEND_IMAGE: row.WAIT_RESEND_IMAGE,
      WAIT_RANDOM_VIDEO: row.WAIT_RANDOM_VIDEO,
      WAIT_RANDOM_IMAGE: row.WAIT_RANDOM_IMAGE,
      NUMBER_REQUEST_DOW: row.NUMBER_REQUEST_DOW,
      SHORT_WORKFLOW_NAME: row.SHORT_WORKFLOW_NAME,
      SHORT_VIDEO_NAME: row.SHORT_VIDEO_NAME,
      SHORT_IMAGE_NAME: row.SHORT_IMAGE_NAME,
      promptMode: row.promptMode,
      downloadMode: row.downloadMode,
      activeProfileId: row.activeProfileId || undefined,
    };
  }
}
