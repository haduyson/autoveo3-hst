/// <reference types="vite/client" />

declare global {
  interface Window {
    electronAPI: {
      // Workflow APIs
      createWorkflow: (data: any) => Promise<any>;
      updateWorkflow: (id: string, data: any) => Promise<any>;
      deleteWorkflow: (id: string) => Promise<boolean>;
      getAllWorkflows: () => Promise<any[]>;
      getWorkflowById: (id: string) => Promise<any>;
      startWorkflow: (id: string) => Promise<boolean>;
      stopWorkflow: (id: string) => Promise<boolean>;

      // Character APIs
      getAllCharacters: (workflowId: string) => Promise<any[]>;
      refreshCharacters: (workflowId: string) => Promise<any[]>;

      // Scene APIs
      getAllScenes: (workflowId: string) => Promise<any[]>;
      refreshScenes: (workflowId: string) => Promise<any[]>;

      // Prompt APIs
      getAllPrompts: (workflowId: string) => Promise<any[]>;
      refreshPrompts: (workflowId: string) => Promise<any[]>;
      importPrompts: (filePath: string) => Promise<any[]>;

      // Video APIs
      getAllVideos: (workflowId: string) => Promise<any[]>;
      refreshVideos: (workflowId: string) => Promise<any[]>;
      mergeVideos: (workflowId: string) => Promise<string>;
      openMergedVideo: (workflowId: string) => Promise<boolean>;

      // VEO Profile APIs
      createProfile: (data: any) => Promise<any>;
      deleteProfile: (id: string) => Promise<boolean>;
      getAllProfiles: () => Promise<any[]>;
      loginProfile: (id: string) => Promise<boolean>;
      importCookie: (filePath: string) => Promise<any[]>;

      // Settings APIs
      getSettings: () => Promise<any>;
      updateSettings: (data: any) => Promise<any>;

      // Log APIs
      getAllLogs: () => Promise<any[]>;
      clearLogs: () => Promise<boolean>;
      addLog: (data: any) => Promise<any>;

      // Social Account APIs
      addSocialAccount: (data: any) => Promise<any>;
      deleteSocialAccount: (id: string) => Promise<boolean>;
      getAllSocialAccounts: () => Promise<any[]>;

      // Upload APIs
      startUpload: (data: any) => Promise<any>;
      scheduleUpload: (data: any) => Promise<any>;
      getUploadHistory: () => Promise<any[]>;
      retryUpload: (id: string) => Promise<boolean>;

      // File System APIs
      selectFolder: () => Promise<string>;
      selectFile: (filters?: any) => Promise<string>;
      openFolder: (path: string) => Promise<boolean>;
      openFile: (path: string) => Promise<boolean>;

      // Event listeners
      onLogUpdate: (callback: (log: any) => void) => void;
      onWorkflowStatusUpdate: (callback: (data: any) => void) => void;
      onVideoStatusUpdate: (callback: (data: any) => void) => void;
    };
  }
}

export {};
