import { getDatabase } from './database';
import { SocialAccount, SocialPlatform } from '@shared/types';
import { nanoid } from 'nanoid';
import { Logger } from './logger';

const logger = new Logger('SocialAccountService');

export class SocialAccountService {
  static async add(data: {
    platform: SocialPlatform;
    username: string;
    displayName: string;
    cookie: string;
  }): Promise<SocialAccount> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const account: SocialAccount = {
        id: nanoid(),
        platform: data.platform,
        username: data.username,
        displayName: data.displayName,
        cookie: data.cookie,
        isActive: true,
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };

      const stmt = db.prepare(`
        INSERT INTO social_accounts (id, platform, username, displayName, cookie, isActive, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        account.id,
        account.platform,
        account.username,
        account.displayName,
        account.cookie,
        account.isActive ? 1 : 0,
        now,
        now
      );

      logger.success(`Added social account: ${account.platform}/${account.username}`);
      return account;
    } catch (error) {
      logger.error('Failed to add social account', error);
      throw error;
    }
  }

  static async delete(id: string): Promise<boolean> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('DELETE FROM social_accounts WHERE id = ?');
      stmt.run(id);

      logger.success(`Deleted social account: ${id}`);
      return true;
    } catch (error) {
      logger.error('Failed to delete social account', error);
      throw error;
    }
  }

  static async getAll(): Promise<SocialAccount[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM social_accounts ORDER BY platform, createdAt DESC');
      const rows = stmt.all() as any[];

      return rows.map((row) => this.mapRowToAccount(row));
    } catch (error) {
      logger.error('Failed to get all social accounts', error);
      throw error;
    }
  }

  static async getByPlatform(platform: SocialPlatform): Promise<SocialAccount[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM social_accounts WHERE platform = ? AND isActive = 1');
      const rows = stmt.all(platform) as any[];

      return rows.map((row) => this.mapRowToAccount(row));
    } catch (error) {
      logger.error('Failed to get accounts by platform', error);
      throw error;
    }
  }

  private static mapRowToAccount(row: any): SocialAccount {
    return {
      id: row.id,
      platform: row.platform,
      username: row.username,
      displayName: row.displayName,
      cookie: row.cookie,
      isActive: Boolean(row.isActive),
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt),
    };
  }
}
