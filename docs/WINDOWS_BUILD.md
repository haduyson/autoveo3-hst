# Windows Build Instructions

## Prerequisites

### For Building on Windows
- **Windows 10 or 11** (64-bit)
- **Node.js 18+** installed
- **Visual Studio Build Tools** (for native modules)
  - Install from: https://visualstudio.microsoft.com/downloads/
  - Select "Desktop development with C++"

### For Building on macOS/Linux (Cross-compilation)
⚠️ **Cross-compiling to Windows from macOS requires additional setup**

Since you're on macOS, you have two options:

#### Option 1: Build on Windows Machine (Recommended)
1. Transfer project to Windows PC
2. Run build commands there
3. Installer will work perfectly

#### Option 2: Use CI/CD Service
Use GitHub Actions or similar to build on Windows:
```yaml
# .github/workflows/build-windows.yml
name: Build Windows
on: [push]
jobs:
  build:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build:win
      - uses: actions/upload-artifact@v3
        with:
          name: windows-installer
          path: release/**/*.exe
```

---

## Build Commands

### Development Build (Test before packaging)
```bash
npm run dev
```

### Production Build for Windows
```bash
npm run build:win
```

This will:
1. Compile TypeScript (`tsc`)
2. Build Vite bundles (`vite build`)
3. Package with electron-builder

### Output
Installer will be created in:
```
release/0.1.0/AUTOVEO3-HST-Setup-0.1.0.exe
```

---

## Build Configuration

Current settings in `package.json`:

```json
{
  "build": {
    "appId": "com.hasontech.autoveo3hst",
    "productName": "AUTOVEO3-HST",
    "win": {
      "target": ["nsis"],
      "arch": ["x64"]
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true
    }
  }
}
```

### Installer Features
- ✅ 64-bit Windows executable
- ✅ NSIS installer
- ✅ User can choose installation directory
- ✅ Desktop shortcut created
- ✅ Start Menu shortcut created
- ✅ Uninstaller included

---

## Testing the Installer

### On Windows 10/11

1. **Install**:
   - Double-click `AUTOVEO3-HST-Setup-0.1.0.exe`
   - Choose installation directory
   - Wait for installation
   - Launch app from Desktop or Start Menu

2. **Test Features**:
   - Open each tab (About, Guide, Workflow, Settings, Upload)
   - Create a workflow
   - Save settings
   - Check logs folder: `%APPDATA%/autoveo3-hst/logs/`
   - Check database: `%APPDATA%/autoveo3-hst/autoveo3.db`

3. **Uninstall**:
   - Windows Settings > Apps > AUTOVEO3-HST
   - Click Uninstall
   - Verify app removed

---

## Minimum System Requirements

### Windows
- **OS**: Windows 10 (64-bit) or Windows 11
- **CPU**: Intel Core i3 or equivalent
- **RAM**: 4GB minimum, 8GB recommended
- **Disk**: 500MB free space (plus space for videos)
- **Display**: 1280x720 minimum resolution

### Additional Requirements
- **Internet**: Required for AI API calls and VEO3
- **Browser**: Chrome installed (for Puppeteer automation)

---

## Known Issues

### 1. Native Module Compilation
If `better-sqlite3` fails to build:
```bash
# On Windows, install Visual Studio Build Tools
npm config set msvs_version 2022
npm rebuild better-sqlite3
```

### 2. Puppeteer Chrome Download
Puppeteer downloads Chromium (~170MB) on first install.
This is normal and required for VEO3 automation.

### 3. FFmpeg Not Included
FFmpeg is NOT bundled in the installer.
Users must install FFmpeg separately:
- Download: https://ffmpeg.org/download.html#build-windows
- Add to PATH

### 4. Antivirus False Positive
Some antivirus may flag the installer as suspicious.
This is common with Electron apps.
Add to antivirus exceptions if needed.

---

## Customization

### Change App Name
Edit `package.json`:
```json
{
  "name": "your-app-name",
  "productName": "Your App Name",
  "build": {
    "appId": "com.yourcompany.yourapp"
  }
}
```

### Add App Icon
1. Create 256x256px ICO file
2. Save as `resources/icons/icon.ico`
3. Add to package.json:
```json
{
  "build": {
    "win": {
      "icon": "resources/icons/icon.ico"
    }
  }
}
```

### Customize Installer
Edit NSIS options in `package.json`:
```json
{
  "build": {
    "nsis": {
      "installerIcon": "resources/icons/installer.ico",
      "uninstallerIcon": "resources/icons/uninstaller.ico",
      "license": "LICENSE.txt",
      "include": "resources/installer-script.nsh"
    }
  }
}
```

---

## Distribution

### Option 1: Direct Distribution
- Upload `.exe` to cloud storage
- Share download link with users
- Users download and install

### Option 2: Microsoft Store
- Requires Developer account ($19 one-time)
- More credibility
- Automatic updates

### Option 3: Auto-Update Server
Setup update server for automatic updates:
```bash
npm install electron-updater
```

---

## Build Troubleshooting

### Build Fails with "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
npm run build:win
```

### Build Succeeds but App Won't Start
- Check logs in: `%APPDATA%/autoveo3-hst/logs/`
- Test in dev mode first: `npm run dev`
- Verify all dependencies bundled

### Installer Too Large (>500MB)
- Exclude unnecessary files in `package.json`:
```json
{
  "build": {
    "files": [
      "!**/.git",
      "!**/node_modules/*/{CHANGELOG.md,README.md,README,readme.md,readme}",
      "!**/node_modules/*/{test,__tests__,tests,powered-test,example,examples}"
    ]
  }
}
```

### Missing Dependencies in Built App
Add to `build.asarUnpack` in package.json:
```json
{
  "build": {
    "asarUnpack": [
      "node_modules/better-sqlite3/**/*",
      "node_modules/puppeteer/**/*"
    ]
  }
}
```

---

## Next Steps After Building

1. **Test thoroughly** on clean Windows 10 and Windows 11 machines
2. **Get feedback** from beta users
3. **Fix bugs** and release updates
4. **Consider code signing** for production (requires certificate)
5. **Setup crash reporting** (e.g., Sentry)
6. **Implement analytics** (optional)

---

## Code Signing (Production)

For production release, sign the installer to avoid Windows warnings:

1. **Get Code Signing Certificate** (~$200-500/year)
   - DigiCert
   - Sectigo
   - GlobalSign

2. **Configure electron-builder**:
```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/cert.pfx",
      "certificatePassword": "cert-password",
      "signingHashAlgorithms": ["sha256"],
      "signDlls": true
    }
  }
}
```

3. **Rebuild**:
```bash
npm run build:win
```

Signed installers get:
- ✅ No "Unknown Publisher" warning
- ✅ Better user trust
- ✅ Required for Microsoft Store

---

## Support

For build issues:
1. Check logs in `release/${version}/builder-debug.yml`
2. Check electron-builder docs: https://www.electron.build/
3. Search GitHub issues: https://github.com/electron-userland/electron-builder/issues

---

**Last Updated**: 2025-11-12  
**Electron Version**: 28.0.0  
**Electron Builder**: 24.9.1
