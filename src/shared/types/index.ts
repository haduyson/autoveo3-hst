/**
 * AI Provider Type
 */
export type AIProvider = 'gemini' | 'openai';

/**
 * Workflow Configuration Interface
 */
export interface WorkflowConfig {
  id: string;
  name: string;
  content: string; // Content/Idea
  aiModel: AIProvider;
  language: string;
  style: VideoStyle;
  duration: number; // seconds
  veoProfile: string;
  projectLink?: string;
  type: VideoType;
  ratio: VideoRatio;
  model: VeoModel;
  count: number;
  downloadFolder: string;
  chatGPTTrainingLink?: string;
  backgroundMusic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type VideoStyle = 
  | '3d_Pixar'
  | '2d_Cartoon'
  | '3d_Cartoon'
  | '3D_CGI_Realistic'
  | 'Anime_Japan'
  | 'CCTV_Found_Footage'
  | 'Documentary_style'
  | 'Epic_survival_cinematic'
  | 'Experimental_Art_film'
  | 'Live_action_cinematic'
  | 'Music_Video_Aesthetic'
  | 'Noir_Black_and_White'
  | 'Pixel_Art_8bit'
  | 'POV_First_person'
  | 'Realistic'
  | 'Realistic_CGI'
  | 'Theatrical_Stage_performance'
  | 'Vintage_Retro';

export type VideoType = 
  | 'Text to Video'
  | 'Text to Video API'
  | 'Image to Video'
  | 'Image to Video API';

export type VideoRatio = '16:9' | '9:16';

export type VeoModel = 
  | 'Veo 3.1 - Fast'
  | 'Veo 3.1 - Quality'
  | 'Veo 2 - Fast'
  | 'Veo 2 - Quality';

/**
 * Character Interface
 */
export interface Character {
  id: string;
  workflowId: string;
  detailedDescription: string;
  createdAt: Date;
}

/**
 * Scene Interface
 */
export interface Scene {
  id: string;
  workflowId: string;
  detailedDescription: string;
  createdAt: Date;
}

/**
 * Prompt Interface
 */
export interface Prompt {
  id: string;
  workflowId: string;
  detailedDescription: string;
  createdAt: Date;
}

/**
 * Video Status
 */
export type VideoStatus = 
  | 'pending'
  | 'processing'
  | 'active'
  | 'completed'
  | 'failed'
  | 'downloading'
  | 'downloaded';

/**
 * Video Result Interface
 */
export interface VideoResult {
  id: string;
  workflowId: string;
  promptId: string;
  promptText: string;
  status: VideoStatus;
  videoUrl?: string;
  localPath?: string;
  thumbnailUrl?: string;
  results: string[]; // Array of result URLs/paths
  createdAt: Date;
  updatedAt: Date;
}

/**
 * VEO Profile Interface
 */
export interface VEOProfile {
  id: string;
  name: string;
  email: string;
  cookie: string;
  chromeProfilePath?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Settings Interface
 */
export interface AppSettings {
  // Paths
  chromeProfilePath: string;
  
  // API Keys
  geminiApiKeys: string[];
  openaiApiKey?: string;
  
  // Wait times (seconds)
  WAIT_GEN_VIDEO: number;
  WAIT_GEN_IMAGE: number;
  WAIT_IF_ERROR: number;
  WAIT_DOW_VIDEO: number;
  WAIT_RESEND_VIDEO: number;
  WAIT_RESEND_IMAGE: number;
  WAIT_RANDOM_VIDEO: number;
  WAIT_RANDOM_IMAGE: number;
  NUMBER_REQUEST_DOW: number;
  
  // Naming
  SHORT_WORKFLOW_NAME: string;
  SHORT_VIDEO_NAME: string;
  SHORT_IMAGE_NAME: string;
  
  // Modes
  promptMode: PromptMode;
  downloadMode: DownloadMode;
  
  // Active profile
  activeProfileId?: string;
}

export type PromptMode = 'ask' | 'resume' | 'reset' | 'keep_char';
export type DownloadMode = '720' | '1080';

/**
 * Log Entry Interface
 */
export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  details?: any;
}

/**
 * Social Platform Types
 */
export type SocialPlatform = 'tiktok' | 'youtube' | 'facebook' | 'zalo' | 'x';

/**
 * Social Account Interface
 */
export interface SocialAccount {
  id: string;
  platform: SocialPlatform;
  username: string;
  displayName: string;
  cookie: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Upload Task Interface
 */
export interface UploadTask {
  id: string;
  videoPath: string;
  accountIds: string[];
  caption: string;
  hashtags: string[];
  scheduledAt?: Date;
  watermarkPath?: string;
  framePath?: string;
  status: UploadStatus;
  uploadResults: UploadResult[];
  createdAt: Date;
  updatedAt: Date;
}

export type UploadStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'scheduled';

/**
 * Upload Result Interface
 */
export interface UploadResult {
  id: string;
  uploadTaskId: string;
  accountId: string;
  platform: SocialPlatform;
  status: 'success' | 'failed' | 'pending';
  videoUrl?: string;
  errorMessage?: string;
  uploadedAt?: Date;
}

/**
 * Watermark/Frame Interface
 */
export interface WatermarkFrame {
  id: string;
  name: string;
  path: string;
  type: 'watermark' | 'frame';
  ratio: VideoRatio;
  previewUrl?: string;
  createdAt: Date;
}
