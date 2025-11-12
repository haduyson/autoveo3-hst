# AUTOVEO3 - HST

## Phần mềm tự động tạo video từ VEO3 và upload đa nền tảng

### Lộ trình phát triển
1. ✅ **Giai đoạn 1**: Bản Unlimited cho Windows (Đang phát triển)
2. ⏳ **Giai đoạn 2**: Bản Unlimited cho MacOS
3. ⏳ **Giai đoạn 3**: Bản Pro thương mại (Windows + MacOS)

---

## 🚀 Quick Start

### Yêu cầu
- **Node.js 18+** 
- **npm 9+**
- **Windows 10/11** (64-bit) - cho Giai đoạn 1
- Git

### Cài đặt

```bash
# Clone repository
git clone <repository-url>
cd autoveo3-hst

# Cài đặt dependencies
npm install

# Chạy development mode
npm run dev

# Build cho Windows
npm run build:win
```

📖 **Chi tiết hướng dẫn**: Xem [docs/SETUP.md](docs/SETUP.md)  
🏗️ **Tài liệu kỹ thuật**: Xem [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)

---

## Cấu trúc dự án

```
autoveo3-hst/
├── src/
│   ├── main/              # Electron main process
│   │   ├── index.ts       # Entry point
│   │   ├── ipc/           # IPC handlers
│   │   └── services/      # Backend services
│   ├── renderer/          # React UI
│   │   ├── App.tsx        
│   │   ├── components/    # UI components
│   │   ├── pages/         # Tab pages
│   │   ├── hooks/         # Custom hooks
│   │   └── store/         # State management
│   ├── shared/            # Shared code
│   │   ├── types/         # TypeScript types
│   │   ├── constants/     # Constants
│   │   └── utils/         # Utility functions
│   └── preload/           # Preload scripts
├── resources/             # App resources
│   ├── icons/
│   ├── watermarks/
│   └── frames/
├── scripts/               # Build & automation scripts
├── docs/                  # Documentation
└── tests/                 # Test files
```

---

## Tech Stack

- **Framework**: Electron 28+ với React 18
- **Language**: TypeScript
- **UI Library**: Ant Design
- **State Management**: Zustand
- **Database**: SQLite (better-sqlite3)
- **Browser Automation**: Puppeteer
- **Video Processing**: FFmpeg
- **API Integration**: Axios
- **Build Tool**: Vite + electron-builder

---

## Tính năng chính

### ✅ Giai đoạn 1 (Windows Unlimited)

#### Tab Workflow
- [x] Quản lý Characters, Scene List, Prompts
- [x] Hiển thị Video Created với real-time status
- [x] Logs chi tiết với timestamp
- [x] Auto-refresh và manual refresh
- [x] Import prompts từ file .txt
- [x] Merge videos và preview

#### Tab Settings
- [x] Chrome profile management
- [x] Cookie management (import từ file)
- [x] Multiple VEO3 profiles
- [x] Gemini/OpenAI API keys rotation
- [x] Wait times configuration
- [x] Prompt modes & Download modes

#### Tab Upload Video
- [x] Login đa nền tảng (TikTok, YouTube, Facebook, Zalo, X)
- [x] Multi-account support
- [x] Upload scheduler
- [x] Watermark/Frame insertion
- [x] Auto-detect video ratio
- [x] Upload history & retry logic

#### Tab Hướng dẫn
- [x] Comprehensive user manual
- [x] Video tutorials
- [x] Troubleshooting guide

#### Tab Thông tin
- [x] App info & version
- [x] Contact & support info

---

## License

Giai đoạn 1: **Unlimited - Internal Use Only**

---

## Contact

**Hason Technology**
- Website: https://hasontech.com
- Hotline: [Đang cập nhật]

---

## 📊 Development Status

**Current Phase**: Giai đoạn 1 - Windows Unlimited  
**Status**: 🚧 Đang phát triển  
**Progress**: 25%

### ✅ Completed
- [x] Project structure setup với Electron + React + TypeScript
- [x] Database schema (SQLite)
- [x] IPC communication structure
- [x] Basic UI layout với 5 tabs
- [x] Logger service (Winston)
- [x] Workflow service (CRUD)
- [x] Settings service
- [x] Documentation đầy đủ

### 🚧 In Progress
- [ ] Workflow UI hoàn chỉnh (Characters, Scenes, Prompts, Videos)
- [ ] Settings UI hoàn chỉnh
- [ ] VEO3 Profile management UI

### ⏳ Upcoming
- [ ] VEO3 automation với Puppeteer
- [ ] AI integration (Gemini/OpenAI)
- [ ] Video processing với FFmpeg
- [ ] Upload module (TikTok, YouTube, Facebook, Zalo, X)
- [ ] Testing & bug fixing
- [ ] Windows installer
