import { getDatabase } from './database';
import { VEOProfile } from '@shared/types';
import { nanoid } from 'nanoid';
import { Logger } from './logger';

const logger = new Logger('ProfileService');

export class ProfileService {
  static async create(data: {
    name: string;
    email: string;
    cookie: string;
    chromeProfilePath?: string;
  }): Promise<VEOProfile> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const profile: VEOProfile = {
        id: nanoid(),
        name: data.name,
        email: data.email,
        cookie: data.cookie,
        chromeProfilePath: data.chromeProfilePath,
        isActive: true,
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };

      const stmt = db.prepare(`
        INSERT INTO veo_profiles (id, name, email, cookie, chromeProfilePath, isActive, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        profile.id,
        profile.name,
        profile.email,
        profile.cookie,
        profile.chromeProfilePath || null,
        profile.isActive ? 1 : 0,
        now,
        now
      );

      logger.success(`Created VEO profile: ${profile.name}`);
      return profile;
    } catch (error) {
      logger.error('Failed to create profile', error);
      throw error;
    }
  }

  static async update(id: string, data: Partial<VEOProfile>): Promise<VEOProfile> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const updates: string[] = [];
      const values: any[] = [];

      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
          updates.push(`${key} = ?`);
          if (key === 'isActive') {
            values.push(value ? 1 : 0);
          } else {
            values.push(value);
          }
        }
      });

      if (updates.length === 0) {
        return this.getById(id);
      }

      updates.push('updatedAt = ?');
      values.push(now);
      values.push(id);

      const stmt = db.prepare(`
        UPDATE veo_profiles SET ${updates.join(', ')} WHERE id = ?
      `);

      stmt.run(...values);

      logger.success(`Updated profile: ${id}`);
      return this.getById(id);
    } catch (error) {
      logger.error('Failed to update profile', error);
      throw error;
    }
  }

  static async delete(id: string): Promise<boolean> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('DELETE FROM veo_profiles WHERE id = ?');
      stmt.run(id);

      logger.success(`Deleted profile: ${id}`);
      return true;
    } catch (error) {
      logger.error('Failed to delete profile', error);
      throw error;
    }
  }

  static async getAll(): Promise<VEOProfile[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM veo_profiles ORDER BY createdAt DESC');
      const rows = stmt.all() as any[];

      return rows.map((row) => this.mapRowToProfile(row));
    } catch (error) {
      logger.error('Failed to get all profiles', error);
      throw error;
    }
  }

  static async getById(id: string): Promise<VEOProfile> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM veo_profiles WHERE id = ?');
      const row = stmt.get(id) as any;

      if (!row) {
        throw new Error(`Profile not found: ${id}`);
      }

      return this.mapRowToProfile(row);
    } catch (error) {
      logger.error('Failed to get profile by id', error);
      throw error;
    }
  }

  static async getActive(): Promise<VEOProfile[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM veo_profiles WHERE isActive = 1');
      const rows = stmt.all() as any[];

      return rows.map((row) => this.mapRowToProfile(row));
    } catch (error) {
      logger.error('Failed to get active profiles', error);
      throw error;
    }
  }

  static async importCookiesFromFile(filePath: string, format: 'txt' | 'json'): Promise<VEOProfile[]> {
    try {
      logger.info(`Importing cookies from ${filePath} (${format})`);
      
      const fs = require('fs');
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const profiles: VEOProfile[] = [];

      if (format === 'txt') {
        // Parse TXT format: email|cookie per line
        const lines = fileContent.split('\n');
        
        for (const line of lines) {
          const trimmedLine = line.trim();
          
          // Skip empty lines and comments
          if (!trimmedLine || trimmedLine.startsWith('#')) {
            continue;
          }

          // Parse email|cookie
          const parts = trimmedLine.split('|');
          if (parts.length !== 2) {
            logger.warn(`Invalid line format (expected email|cookie): ${trimmedLine}`);
            continue;
          }

          const [email, cookie] = parts.map((p: string) => p.trim());
          
          if (!email || !cookie) {
            logger.warn(`Empty email or cookie in line: ${trimmedLine}`);
            continue;
          }

          // Create profile
          const profile = await this.create({
            name: email.split('@')[0], // Use part before @ as name
            email,
            cookie,
          });

          profiles.push(profile);
          logger.success(`Imported profile: ${email}`);
        }
      } else if (format === 'json') {
        // Parse JSON format: [{email, cookie}]
        const data = JSON.parse(fileContent);
        
        if (!Array.isArray(data)) {
          throw new Error('JSON file must contain an array of objects');
        }

        for (const item of data) {
          if (!item.email || !item.cookie) {
            logger.warn(`Invalid JSON object (missing email or cookie): ${JSON.stringify(item)}`);
            continue;
          }

          // Create profile
          const profile = await this.create({
            name: item.name || item.email.split('@')[0],
            email: item.email,
            cookie: item.cookie,
          });

          profiles.push(profile);
          logger.success(`Imported profile: ${item.email}`);
        }
      }

      logger.success(`Imported ${profiles.length} profiles from ${filePath}`);
      return profiles;
    } catch (error) {
      logger.error('Failed to import cookies', error);
      throw error;
    }
  }

  private static mapRowToProfile(row: any): VEOProfile {
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      cookie: row.cookie,
      chromeProfilePath: row.chromeProfilePath,
      isActive: Boolean(row.isActive),
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt),
    };
  }
}
