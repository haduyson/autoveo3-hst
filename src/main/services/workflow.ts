import { getDatabase } from './database';
import { WorkflowConfig } from '@shared/types';
import { nanoid } from 'nanoid';
import { Logger } from './logger';

const logger = new Logger('WorkflowService');

export class WorkflowService {
  static async create(data: Partial<WorkflowConfig>): Promise<WorkflowConfig> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();
      
      const workflow: WorkflowConfig = {
        id: nanoid(),
        name: data.name || 'Untitled Workflow',
        content: data.content || '',
        aiModel: data.aiModel || 'gemini',
        language: data.language || 'vi-VN',
        style: data.style || '3d_Pixar',
        duration: data.duration || 8,
        veoProfile: data.veoProfile || '',
        projectLink: data.projectLink,
        type: data.type || 'Text to Video',
        ratio: data.ratio || '16:9',
        model: data.model || 'Veo 3.1 - Fast',
        count: data.count || 1,
        downloadFolder: data.downloadFolder || '',
        chatGPTTrainingLink: data.chatGPTTrainingLink,
        backgroundMusic: data.backgroundMusic || false,
        createdAt: new Date(now),
        updatedAt: new Date(now),
      };

      const stmt = db.prepare(`
        INSERT INTO workflows (
          id, name, content, aiModel, language, style, duration,
          veoProfile, projectLink, type, ratio, model, count,
          downloadFolder, chatGPTTrainingLink, backgroundMusic,
          createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        workflow.id,
        workflow.name,
        workflow.content,
        workflow.aiModel,
        workflow.language,
        workflow.style,
        workflow.duration,
        workflow.veoProfile,
        workflow.projectLink,
        workflow.type,
        workflow.ratio,
        workflow.model,
        workflow.count,
        workflow.downloadFolder,
        workflow.chatGPTTrainingLink,
        workflow.backgroundMusic ? 1 : 0,
        now,
        now
      );

      logger.success(`Created workflow: ${workflow.name}`);
      return workflow;
    } catch (error) {
      logger.error('Failed to create workflow', error);
      throw error;
    }
  }

  static async update(id: string, data: Partial<WorkflowConfig>): Promise<WorkflowConfig> {
    try {
      const db = getDatabase();
      const now = new Date().toISOString();

      const updates: string[] = [];
      const values: any[] = [];

      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
          updates.push(`${key} = ?`);
          values.push(value);
        }
      });

      if (updates.length === 0) {
        return this.getById(id);
      }

      updates.push('updatedAt = ?');
      values.push(now);
      values.push(id);

      const stmt = db.prepare(`
        UPDATE workflows SET ${updates.join(', ')} WHERE id = ?
      `);

      stmt.run(...values);

      logger.success(`Updated workflow: ${id}`);
      return this.getById(id);
    } catch (error) {
      logger.error('Failed to update workflow', error);
      throw error;
    }
  }

  static async delete(id: string): Promise<boolean> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('DELETE FROM workflows WHERE id = ?');
      stmt.run(id);
      
      logger.success(`Deleted workflow: ${id}`);
      return true;
    } catch (error) {
      logger.error('Failed to delete workflow', error);
      throw error;
    }
  }

  static async getAll(): Promise<WorkflowConfig[]> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM workflows ORDER BY updatedAt DESC');
      const rows = stmt.all() as any[];
      
      return rows.map(row => this.mapRowToWorkflow(row));
    } catch (error) {
      logger.error('Failed to get all workflows', error);
      throw error;
    }
  }

  static async getById(id: string): Promise<WorkflowConfig> {
    try {
      const db = getDatabase();
      const stmt = db.prepare('SELECT * FROM workflows WHERE id = ?');
      const row = stmt.get(id) as any;
      
      if (!row) {
        throw new Error(`Workflow not found: ${id}`);
      }

      return this.mapRowToWorkflow(row);
    } catch (error) {
      logger.error('Failed to get workflow by id', error);
      throw error;
    }
  }

  static async start(id: string): Promise<boolean> {
    try {
      logger.info(`Starting workflow: ${id}`);
      // TODO: Implement workflow execution logic
      return true;
    } catch (error) {
      logger.error('Failed to start workflow', error);
      throw error;
    }
  }

  static async stop(id: string): Promise<boolean> {
    try {
      logger.info(`Stopping workflow: ${id}`);
      // TODO: Implement workflow stop logic
      return true;
    } catch (error) {
      logger.error('Failed to stop workflow', error);
      throw error;
    }
  }

  private static mapRowToWorkflow(row: any): WorkflowConfig {
    return {
      id: row.id,
      name: row.name,
      content: row.content,
      aiModel: row.aiModel,
      language: row.language,
      style: row.style,
      duration: row.duration,
      veoProfile: row.veoProfile,
      projectLink: row.projectLink,
      type: row.type,
      ratio: row.ratio,
      model: row.model,
      count: row.count,
      downloadFolder: row.downloadFolder,
      chatGPTTrainingLink: row.chatGPTTrainingLink,
      backgroundMusic: Boolean(row.backgroundMusic),
      createdAt: new Date(row.createdAt),
      updatedAt: new Date(row.updatedAt),
    };
  }
}
