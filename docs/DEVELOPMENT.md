# AUTOVEO3-HST Development Guide

## Tài liệu kỹ thuật - Giai đoạn 1: Windows Unlimited

### 📋 Mục lục

1. [Tổng quan kiến trúc](#tổng-quan-kiến-trúc)
2. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
3. [Tech Stack](#tech-stack)
4. [Database Schema](#database-schema)
5. [IPC Communication](#ipc-communication)
6. [Services](#services)
7. [Development Workflow](#development-workflow)
8. [Build & Deployment](#build--deployment)

---

## 🏗️ Tổng quan kiến trúc

AUTOVEO3-HST sử dụng kiến trúc **Electron** với 3 processes chính:

```
┌─────────────────────────────────────────────────────┐
│                   Main Process                      │
│  - Application lifecycle                            │
│  - IPC handlers                                     │
│  - Database management                              │
│  - Services (Workflow, VEO3, Video, Upload)         │
└──────────────────┬──────────────────────────────────┘
                   │ IPC Communication
┌──────────────────┴──────────────────────────────────┐
│                Preload Scripts                      │
│  - Context Bridge                                   │
│  - API exposure                                     │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────┴──────────────────────────────────┐
│              Renderer Process                       │
│  - React UI                                         │
│  - State management (Zustand)                       │
│  - Components & Pages                               │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Cấu trúc thư mục

```
autoveo3-hst/
├── src/
│   ├── main/                    # Main process (Node.js)
│   │   ├── index.ts             # Entry point
│   │   ├── ipc/                 # IPC handlers
│   │   │   └── index.ts         # IPC registration
│   │   └── services/            # Backend services
│   │       ├── database.ts      # SQLite database
│   │       ├── logger.ts        # Logging service
│   │       ├── workflow.ts      # Workflow management
│   │       ├── settings.ts      # Settings management
│   │       ├── log.ts           # Log storage
│   │       ├── profile.ts       # VEO Profile management
│   │       ├── veo3.ts          # VEO3 automation (Puppeteer)
│   │       ├── ai.ts            # AI integration (Gemini/OpenAI)
│   │       ├── video.ts         # Video processing (FFmpeg)
│   │       ├── socialAccount.ts # Social accounts management
│   │       └── upload.ts        # Upload service
│   │
│   ├── renderer/                # Renderer process (React)
│   │   ├── main.tsx             # React entry
│   │   ├── App.tsx              # Main App component
│   │   ├── components/          # Reusable components
│   │   │   ├── Layout/
│   │   │   │   └── MainLayout.tsx
│   │   │   ├── Workflow/
│   │   │   ├── Settings/
│   │   │   └── Upload/
│   │   ├── pages/               # Page components
│   │   │   ├── WorkflowPage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── UploadPage.tsx
│   │   │   ├── GuidePage.tsx
│   │   │   └── AboutPage.tsx
│   │   ├── hooks/               # Custom React hooks
│   │   ├── store/               # Zustand stores
│   │   └── utils/               # Utility functions
│   │
│   ├── shared/                  # Shared between processes
│   │   ├── types/               # TypeScript interfaces
│   │   │   └── index.ts
│   │   ├── constants/           # Constants
│   │   │   └── index.ts
│   │   └── utils/               # Shared utilities
│   │
│   └── preload/                 # Preload scripts
│       └── index.ts             # Context bridge
│
├── resources/                   # Static resources
│   ├── icons/
│   ├── watermarks/
│   └── frames/
│
├── scripts/                     # Build scripts
├── docs/                        # Documentation
├── tests/                       # Tests
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🛠️ Tech Stack

### Frontend (Renderer)
- **React 18**: UI framework
- **TypeScript**: Type safety
- **Ant Design**: UI component library
- **Zustand**: State management
- **React Router**: Navigation

### Backend (Main Process)
- **Electron 28**: Desktop framework
- **Node.js**: Runtime
- **SQLite (better-sqlite3)**: Local database
- **Puppeteer**: Browser automation
- **FFmpeg**: Video processing
- **Winston**: Logging

### Build & Development
- **Vite**: Build tool
- **electron-builder**: Package & distribute
- **ESLint**: Linting
- **Prettier**: Code formatting

---

## 🗄️ Database Schema

### SQLite Tables

#### `workflows`
```sql
CREATE TABLE workflows (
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
);
```

#### `characters`
```sql
CREATE TABLE characters (
  id TEXT PRIMARY KEY,
  workflowId TEXT NOT NULL,
  detailedDescription TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  FOREIGN KEY (workflowId) REFERENCES workflows(id) ON DELETE CASCADE
);
```

#### `scenes`, `prompts`
Tương tự như `characters`

#### `videos`
```sql
CREATE TABLE videos (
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
  FOREIGN KEY (workflowId) REFERENCES workflows(id) ON DELETE CASCADE
);
```

#### `veo_profiles`
```sql
CREATE TABLE veo_profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  cookie TEXT NOT NULL,
  chromeProfilePath TEXT,
  isActive INTEGER NOT NULL DEFAULT 1,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

#### `settings`
```sql
CREATE TABLE settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  chromeProfilePath TEXT,
  geminiApiKeys TEXT,
  openaiApiKey TEXT,
  WAIT_GEN_VIDEO INTEGER NOT NULL DEFAULT 300,
  WAIT_GEN_IMAGE INTEGER NOT NULL DEFAULT 180,
  WAIT_IF_ERROR INTEGER NOT NULL DEFAULT 60,
  -- ... other wait times
  promptMode TEXT NOT NULL DEFAULT 'resume',
  downloadMode TEXT NOT NULL DEFAULT '1080',
  activeProfileId TEXT,
  updatedAt TEXT NOT NULL
);
```

#### `social_accounts`
```sql
CREATE TABLE social_accounts (
  id TEXT PRIMARY KEY,
  platform TEXT NOT NULL,
  username TEXT NOT NULL,
  displayName TEXT NOT NULL,
  cookie TEXT NOT NULL,
  isActive INTEGER NOT NULL DEFAULT 1,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

#### `upload_tasks`, `upload_results`, `logs`, `watermarks`
(Chi tiết xem trong `src/main/services/database.ts`)

---

## 📡 IPC Communication

### IPC Channels

Sử dụng `contextBridge` để expose APIs từ Main process sang Renderer:

```typescript
// Main Process
ipcMain.handle('workflow:create', async (_event, data) => {
  return await WorkflowService.create(data);
});

// Renderer Process
const workflow = await window.electronAPI.createWorkflow(data);
```

**Danh sách channels:** Xem `src/shared/constants/index.ts`

---

## 🔧 Services

### WorkflowService
- `create(data)`: Tạo workflow mới
- `update(id, data)`: Cập nhật workflow
- `delete(id)`: Xóa workflow
- `getAll()`: Lấy tất cả workflows
- `getById(id)`: Lấy workflow theo ID
- `start(id)`: Bắt đầu workflow
- `stop(id)`: Dừng workflow

### VEO3Service (TODO)
- `login(profileId)`: Đăng nhập VEO3
- `createVideo(prompt, options)`: Tạo video
- `getVideoStatus(videoId)`: Kiểm tra trạng thái
- `downloadVideo(videoId)`: Download video

### AIService (TODO)
- `generateCharacters(content)`: Tạo nhân vật
- `generateScenes(content)`: Tạo cảnh
- `generatePrompts(content)`: Tạo prompts

### VideoService (TODO)
- `mergeVideos(videoPaths)`: Ghép videos
- `addWatermark(videoPath, watermarkPath)`: Chèn watermark
- `detectRatio(videoPath)`: Detect video ratio

### UploadService (TODO)
- `uploadToTikTok(video, account)`: Upload TikTok
- `uploadToYouTube(video, account)`: Upload YouTube
- ... (các nền tảng khác)

---

## 🚀 Development Workflow

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy development mode
```bash
npm run dev
```
- Vite dev server: `http://localhost:5173`
- Electron window tự động mở

### 3. Build cho Windows
```bash
npm run build:win
```
Output: `release/x.x.x/AUTOVEO3-HST-Setup-x.x.x.exe`

### 4. Linting
```bash
npm run lint
```

---

## 📦 Build & Deployment

### electron-builder Configuration

```json
{
  "build": {
    "appId": "com.hasontech.autoveo3hst",
    "productName": "AUTOVEO3-HST",
    "win": {
      "target": ["nsis"],
      "icon": "resources/icons/icon.ico"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true
    }
  }
}
```

### NSIS Installer
- **One-click**: Tắt (cho phép user chọn thư mục cài đặt)
- **Desktop shortcut**: Có
- **Start menu shortcut**: Có

---

## 🔐 Security

### Cookie & API Key Storage
- Lưu trong SQLite database
- Không log ra console
- Mã hóa (TODO: implement encryption)

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self'">
```

---

## 🧪 Testing

### Unit Tests (TODO)
- Jest cho services
- React Testing Library cho UI

### E2E Tests (TODO)
- Spectron/Playwright cho Electron

---

## 📝 Next Steps

### Giai đoạn 1 (Đang làm):
- [x] Setup project structure
- [x] Database schema
- [x] IPC handlers skeleton
- [x] Basic UI layout
- [ ] Implement WorkflowService
- [ ] Implement VEO3 automation
- [ ] Implement AI integration
- [ ] Implement Video processing
- [ ] Implement Upload module
- [ ] Testing & bug fixing
- [ ] Windows installer

### Giai đoạn 2 (Sau khi Giai đoạn 1 ổn định):
- [ ] Port to MacOS
- [ ] MacOS installer

### Giai đoạn 3 (Sau khi Giai đoạn 2 ổn định):
- [ ] License management
- [ ] Bản Pro

---

## 📞 Support

- **Developer**: Hason Technology
- **Email**: contact@hasontech.com
- **Website**: https://hasontech.com

---

© 2025 Hason Technology. All rights reserved.
