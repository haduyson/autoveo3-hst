import { getDatabase } from './database';
import { UploadTask, UploadResult, UploadStatus, SocialPlatform } from '@shared/types';
import { nanoid } from 'nanoid';
import { Logger } from './logger';

const logger = new Logger('UploadService');

export class UploadService {
  static async createTask(data: {
    videoPath: string;
    accountIds: string[];
    caption: string;
    hashtags: string[];
    scheduledAt?: Date;
    watermarkPath?: string;
    framePath?: string;
  }): Promise<UploadTask> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const task: UploadTask = {
        id: nanoid(),
        videoPath: data.videoPath,
        accountIds: data.accountIds,
        caption: data.caption,
        hashtags: data.hashtags,
        scheduledAt: data.scheduledAt,
        watermarkPath: data.watermarkPath,
        framePath: data.framePath,
        status: data.scheduledAt ? 'scheduled' : 'pending',
        uploadResults: [],
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };

      const stmt = db.prepare(`
        INSERT INTO upload_tasks (
          id, videoPath, caption, hashtags, scheduledAt, 
          watermarkPath, framePath, status, createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        task.id,
        task.videoPath,
        task.caption,
        JSON.stringify(task.hashtags),
        task.scheduledAt?.toISOString() || null,
        task.watermarkPath || null,
        task.framePath || null,
        task.status,
        now,
        now
      );

      // Create upload results for each account
      for (const accountId of data.accountIds) {
        await this.createUploadResult(task.id, accountId);
      }

      logger.success(`Created upload task: ${task.id}`);
      return task;
    } catch (error) {
      logger.error('Failed to create upload task', error);
      throw error;
    }
  }

  static async createUploadResult(taskId: string, accountId: string): Promise<UploadResult> {
    try {
      const db = getDatabase();

      // Get account info to determine platform
      const accountStmt = db.prepare('SELECT platform FROM social_accounts WHERE id = ?');
      const account = accountStmt.get(accountId) as any;

      if (!account) {
        throw new Error(`Account not found: ${accountId}`);
      }

      const result: UploadResult = {
        id: nanoid(),
        uploadTaskId: taskId,
        accountId,
        platform: account.platform,
        status: 'pending',
      };

      const stmt = db.prepare(`
        INSERT INTO upload_results (id, uploadTaskId, accountId, platform, status)
        VALUES (?, ?, ?, ?, ?)
      `);

      stmt.run(result.id, result.uploadTaskId, result.accountId, result.platform, result.status);

      return result;
    } catch (error) {
      logger.error('Failed to create upload result', error);
      throw error;
    }
  }

  static async getHistory(): Promise<UploadTask[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM upload_tasks ORDER BY createdAt DESC LIMIT 100');
      const rows = stmt.all() as any[];

      return rows.map((row) => this.mapRowToTask(row));
    } catch (error) {
      logger.error('Failed to get upload history', error);
      throw error;
    }
  }

  static async retry(taskId: string): Promise<boolean> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      // Reset task status
      const taskStmt = db.prepare(`
        UPDATE upload_tasks SET status = 'pending', updatedAt = ? WHERE id = ?
      `);
      taskStmt.run(now, taskId);

      // Reset failed results
      const resultsStmt = db.prepare(`
        UPDATE upload_results SET status = 'pending' WHERE uploadTaskId = ? AND status = 'failed'
      `);
      resultsStmt.run(taskId);

      logger.success(`Retrying upload task: ${taskId}`);
      return true;
    } catch (error) {
      logger.error('Failed to retry upload', error);
      throw error;
    }
  }

  private static mapRowToTask(row: any): UploadTask {
    return {
      id: row.id,
      videoPath: row.videoPath,
      accountIds: [], // TODO: Load from upload_results
      caption: row.caption,
      hashtags: JSON.parse(row.hashtags || '[]'),
      scheduledAt: row.scheduledAt ? new Date(row.scheduledAt) : undefined,
      watermarkPath: row.watermarkPath,
      framePath: row.framePath,
      status: row.status,
      uploadResults: [], // TODO: Load from upload_results
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt),
    };
  }
}
