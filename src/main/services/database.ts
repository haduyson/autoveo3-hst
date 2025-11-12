import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
import { DB_TABLES } from '@shared/constants';
import { Logger } from './logger';

const logger = new Logger('Database');

let db: Database.Database;

export function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'autoveo3.db');
  
  logger.info(`Initializing database at: ${dbPath}`);
  
  db = new Database(dbPath);
  
  // Enable foreign keys
  db.pragma('foreign_keys = ON');
  
  // Create tables
  createTables();
  
  logger.success('Database initialized successfully');
  
  return db;
}

function createTables() {
  // Workflows table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.WORKFLOWS} (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      content TEXT NOT NULL,
      aiModel TEXT NOT NULL,
      language TEXT NOT NULL,
      style TEXT NOT NULL,
      duration INTEGER NOT NULL,
      veoProfile TEXT,
      projectLink TEXT,
      type TEXT NOT NULL,
      ratio TEXT NOT NULL,
      model TEXT NOT NULL,
      count INTEGER NOT NULL,
      downloadFolder TEXT NOT NULL,
      chatGPTTrainingLink TEXT,
      backgroundMusic INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'idle',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);

  // Characters table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.CHARACTERS} (
      id TEXT PRIMARY KEY,
      workflowId TEXT NOT NULL,
      detailedDescription TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (workflowId) REFERENCES ${DB_TABLES.WORKFLOWS}(id) ON DELETE CASCADE
    )
  `);

  // Scenes table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.SCENES} (
      id TEXT PRIMARY KEY,
      workflowId TEXT NOT NULL,
      detailedDescription TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (workflowId) REFERENCES ${DB_TABLES.WORKFLOWS}(id) ON DELETE CASCADE
    )
  `);

  // Prompts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.PROMPTS} (
      id TEXT PRIMARY KEY,
      workflowId TEXT NOT NULL,
      detailedDescription TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (workflowId) REFERENCES ${DB_TABLES.WORKFLOWS}(id) ON DELETE CASCADE
    )
  `);

  // Videos table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.VIDEOS} (
      id TEXT PRIMARY KEY,
      workflowId TEXT NOT NULL,
      promptId TEXT,
      promptText TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      videoUrl TEXT,
      localPath TEXT,
      thumbnailUrl TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY (workflowId) REFERENCES ${DB_TABLES.WORKFLOWS}(id) ON DELETE CASCADE,
      FOREIGN KEY (promptId) REFERENCES ${DB_TABLES.PROMPTS}(id) ON DELETE SET NULL
    )
  `);

  // VEO Profiles table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.VEO_PROFILES} (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      cookie TEXT NOT NULL,
      chromeProfilePath TEXT,
      isActive INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);

  // Settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.SETTINGS} (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      chromeProfilePath TEXT,
      geminiApiKeys TEXT,
      openaiApiKey TEXT,
      WAIT_GEN_VIDEO INTEGER NOT NULL DEFAULT 300,
      WAIT_GEN_IMAGE INTEGER NOT NULL DEFAULT 180,
      WAIT_IF_ERROR INTEGER NOT NULL DEFAULT 60,
      WAIT_DOW_VIDEO INTEGER NOT NULL DEFAULT 120,
      WAIT_RESEND_VIDEO INTEGER NOT NULL DEFAULT 30,
      WAIT_RESEND_IMAGE INTEGER NOT NULL DEFAULT 30,
      WAIT_RANDOM_VIDEO INTEGER NOT NULL DEFAULT 10,
      WAIT_RANDOM_IMAGE INTEGER NOT NULL DEFAULT 5,
      NUMBER_REQUEST_DOW INTEGER NOT NULL DEFAULT 5,
      SHORT_WORKFLOW_NAME TEXT NOT NULL DEFAULT 'WF',
      SHORT_VIDEO_NAME TEXT NOT NULL DEFAULT 'VID',
      SHORT_IMAGE_NAME TEXT NOT NULL DEFAULT 'IMG',
      promptMode TEXT NOT NULL DEFAULT 'resume',
      downloadMode TEXT NOT NULL DEFAULT '1080',
      activeProfileId TEXT,
      updatedAt TEXT NOT NULL
    )
  `);

  // Logs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.LOGS} (
      id TEXT PRIMARY KEY,
      timestamp TEXT NOT NULL,
      level TEXT NOT NULL,
      message TEXT NOT NULL,
      details TEXT,
      createdAt TEXT NOT NULL
    )
  `);

  // Social Accounts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.SOCIAL_ACCOUNTS} (
      id TEXT PRIMARY KEY,
      platform TEXT NOT NULL,
      username TEXT NOT NULL,
      displayName TEXT NOT NULL,
      cookie TEXT NOT NULL,
      isActive INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);

  // Upload Tasks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.UPLOAD_TASKS} (
      id TEXT PRIMARY KEY,
      videoPath TEXT NOT NULL,
      caption TEXT NOT NULL,
      hashtags TEXT,
      scheduledAt TEXT,
      watermarkPath TEXT,
      framePath TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);

  // Upload Results table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.UPLOAD_RESULTS} (
      id TEXT PRIMARY KEY,
      uploadTaskId TEXT NOT NULL,
      accountId TEXT NOT NULL,
      platform TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      videoUrl TEXT,
      errorMessage TEXT,
      uploadedAt TEXT,
      FOREIGN KEY (uploadTaskId) REFERENCES ${DB_TABLES.UPLOAD_TASKS}(id) ON DELETE CASCADE,
      FOREIGN KEY (accountId) REFERENCES ${DB_TABLES.SOCIAL_ACCOUNTS}(id) ON DELETE CASCADE
    )
  `);

  // Watermarks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ${DB_TABLES.WATERMARKS} (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      path TEXT NOT NULL,
      type TEXT NOT NULL,
      ratio TEXT NOT NULL,
      previewUrl TEXT,
      createdAt TEXT NOT NULL
    )
  `);

  logger.success('All database tables created');
}

export function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

export { db };
