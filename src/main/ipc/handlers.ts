import { ipcMain, dialog } from 'electron';
import { IPC } from '@shared/constants';
import { WorkflowService } from '../services/workflow';
import { SettingsService } from '../services/settings';
import { LogService } from '../services/log';
import { ProfileService } from '../services/profile';
import { SocialAccountService } from '../services/socialAccount';
import { UploadService } from '../services/upload';

export function setupIPCHandlers() {
  // ===== Workflow Handlers =====
  ipcMain.handle(IPC.WORKFLOW.CREATE, async (_, data) => {
    return await WorkflowService.create(data);
  });

  ipcMain.handle(IPC.WORKFLOW.UPDATE, async (_, id, data) => {
    return await WorkflowService.update(id, data);
  });

  ipcMain.handle(IPC.WORKFLOW.DELETE, async (_, id) => {
    return await WorkflowService.delete(id);
  });

  ipcMain.handle(IPC.WORKFLOW.GET_ALL, async () => {
    return await WorkflowService.getAll();
  });

  ipcMain.handle(IPC.WORKFLOW.GET_BY_ID, async (_, id) => {
    return await WorkflowService.getById(id);
  });

  ipcMain.handle(IPC.WORKFLOW.START, async (_, id) => {
    return await WorkflowService.start(id);
  });

  ipcMain.handle(IPC.WORKFLOW.STOP, async (_, id) => {
    return await WorkflowService.stop(id);
  });

  // ===== Settings Handlers =====
  ipcMain.handle(IPC.SETTINGS.GET, async () => {
    return await SettingsService.get();
  });

  ipcMain.handle(IPC.SETTINGS.UPDATE, async (_, data) => {
    return await SettingsService.update(data);
  });

  // ===== Log Handlers =====
  ipcMain.handle(IPC.LOG.GET_ALL, async () => {
    return await LogService.getAll();
  });

  ipcMain.handle(IPC.LOG.CLEAR, async () => {
    return await LogService.clear();
  });

  // ===== Profile Handlers =====
  ipcMain.handle(IPC.PROFILE.CREATE, async (_, data) => {
    return await ProfileService.create(data);
  });

  ipcMain.handle(IPC.PROFILE.UPDATE, async (_, id, data) => {
    return await ProfileService.update(id, data);
  });

  ipcMain.handle(IPC.PROFILE.DELETE, async (_, id) => {
    return await ProfileService.delete(id);
  });

  ipcMain.handle(IPC.PROFILE.GET_ALL, async () => {
    return await ProfileService.getAll();
  });

  ipcMain.handle(IPC.PROFILE.GET_ACTIVE, async () => {
    return await ProfileService.getActive();
  });

  // ===== Social Account Handlers =====
  ipcMain.handle(IPC.SOCIAL.ADD_ACCOUNT, async (_, data) => {
    return await SocialAccountService.add(data);
  });

  ipcMain.handle(IPC.SOCIAL.DELETE_ACCOUNT, async (_, id) => {
    return await SocialAccountService.delete(id);
  });

  ipcMain.handle(IPC.SOCIAL.GET_ACCOUNTS, async () => {
    return await SocialAccountService.getAll();
  });

  ipcMain.handle(IPC.SOCIAL.GET_BY_PLATFORM, async (_, platform) => {
    return await SocialAccountService.getByPlatform(platform);
  });

  // ===== Upload Handlers =====
  ipcMain.handle(IPC.UPLOAD.CREATE_TASK, async (_, data) => {
    return await UploadService.createTask(data);
  });

  ipcMain.handle(IPC.UPLOAD.GET_HISTORY, async () => {
    return await UploadService.getHistory();
  });

  ipcMain.handle(IPC.UPLOAD.RETRY, async (_, taskId) => {
    return await UploadService.retry(taskId);
  });

  // ===== Dialog Handlers =====
  ipcMain.handle(IPC.DIALOG.SELECT_FOLDER, async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
    });
    return result.filePaths[0];
  });

  ipcMain.handle(IPC.DIALOG.SELECT_FILE, async (_, options) => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: options?.filters || [],
    });
    return result.filePaths[0];
  });
}
