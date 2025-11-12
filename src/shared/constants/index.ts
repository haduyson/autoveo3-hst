/**
 * Application Constants
 */

// Application Info
export const APP_INFO = {
  NAME: 'AUTOVEO3-HST',
  VERSION: '0.1.0',
  COMPANY: 'Hason Technology',
  WEBSITE: 'https://hasontech.com',
  HOTLINE: '[Đang cập nhật]',
  BUILD_TYPE: 'Unlimited - Nội bộ',
} as const;

// Video Styles
export const VIDEO_STYLES = [
  { value: '3d_Pixar', label: '3D Pixar' },
  { value: '2d_Cartoon', label: '2D Cartoon' },
  { value: '3d_Cartoon', label: '3D Cartoon' },
  { value: '3D_CGI_Realistic', label: '3D CGI Realistic' },
  { value: 'Anime_Japan', label: 'Anime Japan' },
  { value: 'CCTV_Found_Footage', label: 'CCTV Found Footage' },
  { value: 'Documentary_style', label: 'Documentary Style' },
  { value: 'Epic_survival_cinematic', label: 'Epic Survival Cinematic' },
  { value: 'Experimental_Art_film', label: 'Experimental Art Film' },
  { value: 'Live_action_cinematic', label: 'Live Action Cinematic' },
  { value: 'Music_Video_Aesthetic', label: 'Music Video Aesthetic' },
  { value: 'Noir_Black_and_White', label: 'Noir Black and White' },
  { value: 'Pixel_Art_8bit', label: 'Pixel Art 8-bit' },
  { value: 'POV_First_person', label: 'POV First Person' },
  { value: 'Realistic', label: 'Realistic' },
  { value: 'Realistic_CGI', label: 'Realistic CGI' },
  { value: 'Theatrical_Stage_performance', label: 'Theatrical Stage Performance' },
  { value: 'Vintage_Retro', label: 'Vintage Retro' },
] as const;

// Video Types
export const VIDEO_TYPES = [
  { value: 'Text to Video', label: 'Text to Video' },
  { value: 'Text to Video API', label: 'Text to Video API' },
  { value: 'Image to Video', label: 'Image to Video' },
  { value: 'Image to Video API', label: 'Image to Video API' },
] as const;

// Video Ratios
export const VIDEO_RATIOS = [
  { value: '16:9', label: '16:9 (Khổ ngang)' },
  { value: '9:16', label: '9:16 (Khổ dọc)' },
] as const;

// VEO Models
export const VEO_MODELS = [
  { value: 'Veo 3.1 - Fast', label: 'Veo 3.1 - Fast' },
  { value: 'Veo 3.1 - Quality', label: 'Veo 3.1 - Quality' },
  { value: 'Veo 2 - Fast', label: 'Veo 2 - Fast' },
  { value: 'Veo 2 - Quality', label: 'Veo 2 - Quality' },
] as const;

// Video Counts
export const VIDEO_COUNTS = [1, 2, 3, 4] as const;

// Languages
export const LANGUAGES = [
  { value: 'vi-VN', label: 'Tiếng Việt' },
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '中文 (简体)' },
  { value: 'ja-JP', label: '日本語' },
  { value: 'ko-KR', label: '한국어' },
  { value: 'th-TH', label: 'ไทย' },
  { value: 'id-ID', label: 'Bahasa Indonesia' },
] as const;

// AI Models
export const AI_MODELS = [
  { value: 'gemini', label: 'Gemini API' },
  { value: 'openai', label: 'OpenAI' },
] as const;

// Prompt Modes
export const PROMPT_MODES = [
  { value: 'ask', label: 'Ask - Hỏi lại nếu thiếu thông tin' },
  { value: 'resume', label: 'Resume - Tiếp tục từ lần trước' },
  { value: 'reset', label: 'Reset - Bắt đầu lại từ đầu' },
  { value: 'keep_char', label: 'Keep Char - Giữ nhân vật cũ' },
] as const;

// Download Modes
export const DOWNLOAD_MODES = [
  { value: '720', label: '720p' },
  { value: '1080', label: '1080p' },
] as const;

// Social Platforms
export const SOCIAL_PLATFORMS = [
  { value: 'tiktok', label: 'TikTok', icon: '🎵' },
  { value: 'youtube', label: 'YouTube', icon: '📺' },
  { value: 'facebook', label: 'Facebook Reels', icon: '📘' },
  { value: 'zalo', label: 'Zalo', icon: '💬' },
  { value: 'x', label: 'X (Twitter)', icon: '🐦' },
] as const;

// Default Settings
export const DEFAULT_SETTINGS = {
  chromeProfilePath: '',
  geminiApiKeys: [],
  openaiApiKey: '',
  WAIT_GEN_VIDEO: 300,
  WAIT_GEN_IMAGE: 180,
  WAIT_IF_ERROR: 60,
  WAIT_DOW_VIDEO: 120,
  WAIT_RESEND_VIDEO: 30,
  WAIT_RESEND_IMAGE: 30,
  WAIT_RANDOM_VIDEO: 10,
  WAIT_RANDOM_IMAGE: 5,
  NUMBER_REQUEST_DOW: 5,
  SHORT_WORKFLOW_NAME: 'WF',
  SHORT_VIDEO_NAME: 'VID',
  SHORT_IMAGE_NAME: 'IMG',
  promptMode: 'resume' as const,
  downloadMode: '1080' as const,
} as const;

// Auto Refresh Intervals (seconds)
export const AUTO_REFRESH_INTERVALS = [
  { value: 5, label: '5 giây' },
  { value: 10, label: '10 giây' },
  { value: 30, label: '30 giây' },
  { value: 60, label: '1 phút' },
  { value: 300, label: '5 phút' },
  { value: 0, label: 'Tắt' },
] as const;

// File Import Types
export const IMPORT_FILE_TYPES = {
  PROMPTS: '.txt',
  COOKIES_TXT: '.txt',
  COOKIES_JSON: '.json',
} as const;

// URLs
export const URLS = {
  VEO3_FLOW: 'https://labs.google/fx/vi/tools/flow',
  GMAIL_LOGIN: 'https://accounts.google.com',
} as const;

// Database Tables
export const DB_TABLES = {
  WORKFLOWS: 'workflows',
  CHARACTERS: 'characters',
  SCENES: 'scenes',
  PROMPTS: 'prompts',
  VIDEOS: 'videos',
  VEO_PROFILES: 'veo_profiles',
  SETTINGS: 'settings',
  LOGS: 'logs',
  SOCIAL_ACCOUNTS: 'social_accounts',
  UPLOAD_TASKS: 'upload_tasks',
  UPLOAD_RESULTS: 'upload_results',
  WATERMARKS: 'watermarks',
} as const;

// IPC Channels
export const IPC_CHANNELS = {
  // Workflow
  WORKFLOW_CREATE: 'workflow:create',
  WORKFLOW_UPDATE: 'workflow:update',
  WORKFLOW_DELETE: 'workflow:delete',
  WORKFLOW_GET_ALL: 'workflow:get-all',
  WORKFLOW_GET_BY_ID: 'workflow:get-by-id',
  WORKFLOW_START: 'workflow:start',
  WORKFLOW_STOP: 'workflow:stop',
  
  // Characters
  CHARACTER_GET_ALL: 'character:get-all',
  CHARACTER_REFRESH: 'character:refresh',
  
  // Scenes
  SCENE_GET_ALL: 'scene:get-all',
  SCENE_REFRESH: 'scene:refresh',
  
  // Prompts
  PROMPT_GET_ALL: 'prompt:get-all',
  PROMPT_REFRESH: 'prompt:refresh',
  PROMPT_IMPORT: 'prompt:import',
  
  // Videos
  VIDEO_GET_ALL: 'video:get-all',
  VIDEO_REFRESH: 'video:refresh',
  VIDEO_MERGE: 'video:merge',
  VIDEO_OPEN_MERGED: 'video:open-merged',
  
  // VEO Profiles
  PROFILE_CREATE: 'profile:create',
  PROFILE_DELETE: 'profile:delete',
  PROFILE_GET_ALL: 'profile:get-all',
  PROFILE_LOGIN: 'profile:login',
  PROFILE_IMPORT_COOKIE: 'profile:import-cookie',
  
  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_UPDATE: 'settings:update',
  
  // Logs
  LOG_GET_ALL: 'log:get-all',
  LOG_CLEAR: 'log:clear',
  LOG_ADD: 'log:add',
  
  // Social Accounts
  SOCIAL_ACCOUNT_ADD: 'social:account-add',
  SOCIAL_ACCOUNT_DELETE: 'social:account-delete',
  SOCIAL_ACCOUNT_GET_ALL: 'social:account-get-all',
  
  // Upload
  UPLOAD_START: 'upload:start',
  UPLOAD_SCHEDULE: 'upload:schedule',
  UPLOAD_GET_HISTORY: 'upload:get-history',
  UPLOAD_RETRY: 'upload:retry',
  
  // File System
  FS_SELECT_FOLDER: 'fs:select-folder',
  FS_SELECT_FILE: 'fs:select-file',
  FS_OPEN_FOLDER: 'fs:open-folder',
  FS_OPEN_FILE: 'fs:open-file',
} as const;

// IPC object for modern usage
export const IPC = {
  WORKFLOW: {
    CREATE: 'workflow:create',
    UPDATE: 'workflow:update',
    DELETE: 'workflow:delete',
    GET_ALL: 'workflow:get-all',
    GET_BY_ID: 'workflow:get-by-id',
    START: 'workflow:start',
    STOP: 'workflow:stop',
  },
  PROFILE: {
    CREATE: 'profile:create',
    UPDATE: 'profile:update',
    DELETE: 'profile:delete',
    GET_ALL: 'profile:get-all',
    GET_ACTIVE: 'profile:get-active',
  },
  SETTINGS: {
    GET: 'settings:get',
    UPDATE: 'settings:update',
  },
  LOG: {
    GET_ALL: 'log:get-all',
    CLEAR: 'log:clear',
  },
  SOCIAL: {
    ADD_ACCOUNT: 'social:account-add',
    DELETE_ACCOUNT: 'social:account-delete',
    GET_ACCOUNTS: 'social:account-get-all',
    GET_BY_PLATFORM: 'social:get-by-platform',
  },
  UPLOAD: {
    CREATE_TASK: 'upload:create-task',
    GET_HISTORY: 'upload:get-history',
    RETRY: 'upload:retry',
  },
  DIALOG: {
    SELECT_FOLDER: 'fs:select-folder',
    SELECT_FILE: 'fs:select-file',
  },
} as const;

