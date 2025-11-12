import { contextBridge, ipcRenderer } from 'electron';
import { IPC } from '@shared/constants';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // Workflow APIs
  workflow: {
    create: (data: any) => ipcRenderer.invoke(IPC.WORKFLOW.CREATE, data),
    update: (id: string, data: any) => ipcRenderer.invoke(IPC.WORKFLOW.UPDATE, id, data),
    delete: (id: string) => ipcRenderer.invoke(IPC.WORKFLOW.DELETE, id),
    getAll: () => ipcRenderer.invoke(IPC.WORKFLOW.GET_ALL),
    getById: (id: string) => ipcRenderer.invoke(IPC.WORKFLOW.GET_BY_ID, id),
    start: (id: string) => ipcRenderer.invoke(IPC.WORKFLOW.START, id),
    stop: (id: string) => ipcRenderer.invoke(IPC.WORKFLOW.STOP, id),
  },

  // Profile APIs
  profile: {
    create: (data: any) => ipcRenderer.invoke(IPC.PROFILE.CREATE, data),
    update: (id: string, data: any) => ipcRenderer.invoke(IPC.PROFILE.UPDATE, id, data),
    delete: (id: string) => ipcRenderer.invoke(IPC.PROFILE.DELETE, id),
    getAll: () => ipcRenderer.invoke(IPC.PROFILE.GET_ALL),
    getActive: () => ipcRenderer.invoke(IPC.PROFILE.GET_ACTIVE),
  },

  // Settings APIs
  settings: {
    get: () => ipcRenderer.invoke(IPC.SETTINGS.GET),
    update: (data: any) => ipcRenderer.invoke(IPC.SETTINGS.UPDATE, data),
  },

  // Log APIs
  log: {
    getAll: () => ipcRenderer.invoke(IPC.LOG.GET_ALL),
    clear: () => ipcRenderer.invoke(IPC.LOG.CLEAR),
  },

  // Social Account APIs
  social: {
    addAccount: (data: any) => ipcRenderer.invoke(IPC.SOCIAL.ADD_ACCOUNT, data),
    deleteAccount: (id: string) => ipcRenderer.invoke(IPC.SOCIAL.DELETE_ACCOUNT, id),
    getAccounts: () => ipcRenderer.invoke(IPC.SOCIAL.GET_ACCOUNTS),
    getByPlatform: (platform: string) => ipcRenderer.invoke(IPC.SOCIAL.GET_BY_PLATFORM, platform),
  },

  // Upload APIs
  upload: {
    createTask: (data: any) => ipcRenderer.invoke(IPC.UPLOAD.CREATE_TASK, data),
    getHistory: () => ipcRenderer.invoke(IPC.UPLOAD.GET_HISTORY),
    retry: (taskId: string) => ipcRenderer.invoke(IPC.UPLOAD.RETRY, taskId),
  },

  // Dialog APIs
  dialog: {
    selectFolder: () => ipcRenderer.invoke(IPC.DIALOG.SELECT_FOLDER),
    selectFile: (options?: any) => ipcRenderer.invoke(IPC.DIALOG.SELECT_FILE, options),
  },

  // Event listeners
  onLogUpdate: (callback: (log: any) => void) => {
    ipcRenderer.on('log:update', (_event, log) => callback(log));
  },
  onWorkflowStatusUpdate: (callback: (data: any) => void) => {
    ipcRenderer.on('workflow:status-update', (_event, data) => callback(data));
  },
});

// Export types for TypeScript
declare global {
  interface Window {
    electron: {
      workflow: {
        create: (data: any) => Promise<any>;
        update: (id: string, data: any) => Promise<any>;
        delete: (id: string) => Promise<boolean>;
        getAll: () => Promise<any[]>;
        getById: (id: string) => Promise<any>;
        start: (id: string) => Promise<boolean>;
        stop: (id: string) => Promise<boolean>;
      };
      profile: {
        create: (data: any) => Promise<any>;
        update: (id: string, data: any) => Promise<any>;
        delete: (id: string) => Promise<boolean>;
        getAll: () => Promise<any[]>;
        getActive: () => Promise<any[]>;
      };
      settings: {
        get: () => Promise<any>;
        update: (data: any) => Promise<any>;
      };
      log: {
        getAll: () => Promise<any[]>;
        clear: () => Promise<boolean>;
      };
      social: {
        addAccount: (data: any) => Promise<any>;
        deleteAccount: (id: string) => Promise<boolean>;
        getAccounts: () => Promise<any[]>;
        getByPlatform: (platform: string) => Promise<any[]>;
      };
      upload: {
        createTask: (data: any) => Promise<any>;
        getHistory: () => Promise<any[]>;
        retry: (taskId: string) => Promise<boolean>;
      };
      dialog: {
        selectFolder: () => Promise<string>;
        selectFile: (options?: any) => Promise<string>;
      };
      onLogUpdate: (callback: (log: any) => void) => void;
      onWorkflowStatusUpdate: (callback: (data: any) => void) => void;
    };
  }
}

