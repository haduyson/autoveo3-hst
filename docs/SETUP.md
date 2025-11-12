# 🚀 Hướng dẫn cài đặt và chạy AUTOVEO3-HST

## 📋 Yêu cầu hệ thống

### Development Environment
- **Node.js**: v18.x hoặc cao hơn
- **npm**: v9.x hoặc cao hơn
- **Git**: Để clone repository
- **Windows 10/11**: Cho giai đoạn 1 (64-bit)

### Optional (sẽ cần khi triển khai đầy đủ)
- **Python 3.8+**: Cho automation scripts
- **Chrome/Chromium**: Cho browser automation

---

## 🛠️ Cài đặt

### Bước 1: Clone repository

```bash
git clone https://github.com/your-org/autoveo3-hst.git
cd autoveo3-hst
```

### Bước 2: Cài đặt dependencies

```bash
npm install
```

**Lưu ý**: Quá trình cài đặt có thể mất vài phút vì phải download Electron, Puppeteer và các dependencies khác.

### Bước 3: Kiểm tra cài đặt

```bash
npm run lint
```

Nếu không có lỗi, bạn đã cài đặt thành công!

---

## 🏃 Chạy ứng dụng

### Development Mode

```bash
npm run dev
```

Lệnh này sẽ:
1. Khởi động Vite dev server (http://localhost:5173)
2. Mở Electron window tự động
3. Enable Hot Module Replacement (HMR)
4. Mở DevTools tự động

**Lưu ý**: Nếu gặp lỗi "Cannot find module", hãy xóa folder `node_modules` và chạy lại `npm install`.

### Production Build

```bash
npm run build:win
```

Installer sẽ được tạo tại: `release/<version>/AUTOVEO3-HST-Setup-<version>.exe`

---

## 📂 Cấu trúc dự án (Chi tiết)

```
autoveo3-hst/
│
├── src/
│   ├── main/                    # Electron Main Process
│   │   ├── index.ts             # Entry point
│   │   ├── ipc/                 # IPC handlers
│   │   └── services/            # Backend services
│   │       ├── database.ts      # SQLite management
│   │       ├── logger.ts        # Winston logger
│   │       ├── workflow.ts      # Workflow CRUD
│   │       ├── settings.ts      # Settings management
│   │       └── log.ts           # Log storage
│   │
│   ├── renderer/                # React UI
│   │   ├── main.tsx             # React entry
│   │   ├── App.tsx              # Root component
│   │   ├── components/          # UI components
│   │   ├── pages/               # Page components
│   │   ├── hooks/               # Custom hooks
│   │   └── store/               # State management
│   │
│   ├── shared/                  # Shared code
│   │   ├── types/               # TypeScript types
│   │   ├── constants/           # Constants
│   │   └── utils/               # Utilities
│   │
│   └── preload/                 # Preload scripts
│       └── index.ts             # Context bridge
│
├── resources/                   # Static assets
├── docs/                        # Documentation
├── scripts/                     # Build scripts
│
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite config
├── .eslintrc.cjs                # ESLint config
└── README.md                    # This file
```

---

## 🔧 Development Tips

### Hot Reload
Khi bạn sửa code trong `src/renderer/`, UI sẽ tự động reload.
Khi sửa code trong `src/main/` hoặc `src/preload/`, bạn cần restart app (Ctrl+R trong Electron window).

### DevTools
- **Renderer DevTools**: Tự động mở khi chạy `npm run dev`
- **Main Process Debug**: Sử dụng VSCode debugger (xem `.vscode/launch.json` - TODO)

### Database Location
SQLite database được lưu tại:
- **Windows**: `C:\Users\<username>\AppData\Roaming\AUTOVEO3-HST\autoveo3.db`
- **MacOS**: `~/Library/Application Support/AUTOVEO3-HST/autoveo3.db`

### Logs Location
Log files được lưu tại:
- **Windows**: `C:\Users\<username>\AppData\Roaming\AUTOVEO3-HST\logs\`
- **MacOS**: `~/Library/Application Support/AUTOVEO3-HST/logs/`

---

## 🐛 Troubleshooting

### Lỗi: "Cannot find module 'electron'"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: "Failed to load module script"
- Đảm bảo Vite dev server đang chạy
- Kiểm tra port 5173 có bị block không

### Lỗi: "sqlite3 bindings not found"
```bash
npm rebuild better-sqlite3
```

### Lỗi khi build: "electron-builder failed"
- Kiểm tra có đủ disk space không
- Chạy với quyền Administrator (Windows)

---

## 📦 Build cho Production

### Windows Installer

```bash
npm run build:win
```

**Output**: `release/<version>/AUTOVEO3-HST-Setup-<version>.exe`

**File size**: ~150-200 MB (bao gồm Electron runtime và dependencies)

### Tùy chỉnh Installer

Sửa file `package.json` section `build`:

```json
{
  "build": {
    "appId": "com.hasontech.autoveo3hst",
    "productName": "AUTOVEO3-HST",
    "win": {
      "target": ["nsis"],
      "icon": "resources/icons/icon.ico"
    }
  }
}
```

---

## 🧪 Testing

### Run Tests (TODO)

```bash
npm test
```

### Run Lint

```bash
npm run lint
```

### Type Check

```bash
npx tsc --noEmit
```

---

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development mode |
| `npm run build` | Build for all platforms |
| `npm run build:win` | Build Windows installer |
| `npm run build:mac` | Build MacOS installer (Giai đoạn 2) |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

---

## 🔐 Environment Variables (TODO)

Tạo file `.env` trong root directory:

```env
# Development
NODE_ENV=development
VITE_API_URL=http://localhost:3000

# Production
# NODE_ENV=production
```

---

## 📚 Tài liệu tham khảo

- [Electron Documentation](https://www.electronjs.org/docs/latest)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Ant Design Components](https://ant.design/components/overview)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 🤝 Contributing

### Quy trình development

1. Tạo branch mới từ `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Commit changes
   ```bash
   git add .
   git commit -m "feat: description of changes"
   ```

3. Push và tạo Pull Request
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Convention

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

---

## 📞 Support & Contact

- **Developer**: Hason Technology
- **Email**: contact@hasontech.com
- **Website**: https://hasontech.com

---

## 📄 License

Proprietary - © 2025 Hason Technology. All rights reserved.

---

## 🎯 Roadmap

### ✅ Đã hoàn thành
- [x] Project setup
- [x] Database schema
- [x] Basic UI layout
- [x] IPC communication structure

### 🚧 Đang làm (Giai đoạn 1)
- [ ] Workflow management UI
- [ ] Settings UI
- [ ] VEO3 automation
- [ ] AI integration (Gemini/OpenAI)
- [ ] Video processing (FFmpeg)
- [ ] Upload module
- [ ] Testing & bug fixing
- [ ] Windows installer

### ⏳ Sắp tới (Giai đoạn 2)
- [ ] MacOS support
- [ ] MacOS installer

### 🔮 Tương lai (Giai đoạn 3)
- [ ] License management
- [ ] Pro version features

---

**Last Updated**: 2025-11-12  
**Version**: 0.1.0
