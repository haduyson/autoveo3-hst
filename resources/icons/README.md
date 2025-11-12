# App Icons

## Required Icons

### Windows
- **icon.ico**: 256x256px ICO file
  - Contains multiple sizes: 16x16, 32x32, 48x48, 256x256

### macOS
- **icon.icns**: ICNS file with multiple resolutions
  - 16x16, 32x32, 128x128, 256x256, 512x512

### Linux
- **icon.png**: 512x512px PNG file

## How to Create Icons

### From PNG Source
1. Create a 1024x1024px PNG with your logo
2. Use online tools to convert:
   - Windows: https://convertio.co/png-ico/
   - macOS: https://iconverticons.com/online/
   - Or use `electron-icon-builder` package

### Quick Generation
```bash
npm install -g electron-icon-builder
electron-icon-builder --input=./icon-source.png --output=./resources/icons
```

## Current Status
⚠️ **Icons not yet created**

For now, the app will use Electron's default icon.

To add custom icons:
1. Create a 1024x1024px logo for AUTOVEO3-HST
2. Convert to required formats
3. Place in this directory
4. Rebuild app

## Temporary Workaround
App will work without custom icons, using Electron defaults.
