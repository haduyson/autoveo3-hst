import { ipcMain, dialog, shell } from 'electron';
import { IPC_CHANNELS } from '@shared/constants';
import { WorkflowService } from './services/workflow';
import { ProfileService } from './services/profile';
import { SettingsService } from './services/settings';
import { LogService } from './services/log';
import { SocialAccountService } from './services/socialAccount';
import { UploadService } from './services/upload';
import { Logger } from './services/logger';

const logger = new Logger('IPC');

export function setupIpcHandlers() {
  // Workflow handlers
  ipcMain.handle(IPC_CHANNELS.WORKFLOW_CREATE, async (_event, data) => {
    try {
      return await WorkflowService.create(data);
    } catch (error) {
      logger.error('Failed to create workflow', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_UPDATE, async (_event, id, data) => {
    try {
      return await WorkflowService.update(id, data);
    } catch (error) {
      logger.error('Failed to update workflow', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_DELETE, async (_event, id) => {
    try {
      return await WorkflowService.delete(id);
    } catch (error) {
      logger.error('Failed to delete workflow', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_GET_ALL, async () => {
    try {
      return await WorkflowService.getAll();
    } catch (error) {
      logger.error('Failed to get all workflows', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_GET_BY_ID, async (_event, id) => {
    try {
      return await WorkflowService.getById(id);
    } catch (error) {
      logger.error('Failed to get workflow by id', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_START, async (_event, id) => {
    try {
      return await WorkflowService.start(id);
    } catch (error) {
      logger.error('Failed to start workflow', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.WORKFLOW_STOP, async (_event, id) => {
    try {
      return await WorkflowService.stop(id);
    } catch (error) {
      logger.error('Failed to stop workflow', error);
      throw error;
    }
  });

  // Settings handlers
  ipcMain.handle(IPC_CHANNELS.SETTINGS_GET, async () => {
    try {
      return await SettingsService.get();
    } catch (error) {
      logger.error('Failed to get settings', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.SETTINGS_UPDATE, async (_event, data) => {
    try {
      return await SettingsService.update(data);
    } catch (error) {
      logger.error('Failed to update settings', error);
      throw error;
    }
  });

  // Log handlers
  ipcMain.handle(IPC_CHANNELS.LOG_GET_ALL, async () => {
    try {
      return await LogService.getAll();
    } catch (error) {
      logger.error('Failed to get logs', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.LOG_CLEAR, async () => {
    try {
      return await LogService.clear();
    } catch (error) {
      logger.error('Failed to clear logs', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.LOG_ADD, async (_event, data) => {
    try {
      return await LogService.add(data);
    } catch (error) {
      logger.error('Failed to add log', error);
      throw error;
    }
  });

  // File system handlers
  ipcMain.handle(IPC_CHANNELS.FS_SELECT_FOLDER, async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
      });
      return result.filePaths[0];
    } catch (error) {
      logger.error('Failed to select folder', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.FS_SELECT_FILE, async (_event, filters) => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openFile'],
        filters: filters || [],
      });
      return result.filePaths[0];
    } catch (error) {
      logger.error('Failed to select file', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.FS_OPEN_FOLDER, async (_event, path) => {
    try {
      await shell.openPath(path);
      return true;
    } catch (error) {
      logger.error('Failed to open folder', error);
      throw error;
    }
  });

  ipcMain.handle(IPC_CHANNELS.FS_OPEN_FILE, async (_event, path) => {
    try {
      await shell.openPath(path);
      return true;
    } catch (error) {
      logger.error('Failed to open file', error);
      throw error;
    }
  });

  logger.info('IPC handlers setup complete');
}
