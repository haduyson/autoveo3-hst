# ✅ AUTOVEO3-HST Installation Verification Checklist

## Pre-Installation

- [ ] Node.js 18+ installed
- [ ] npm 9+ installed
- [ ] Git installed (optional)
- [ ] 2GB+ free disk space

## Installation

- [ ] Cloned/downloaded project
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed (check package-lock.json created)
- [ ] No fatal errors in terminal

## Development Mode Test

- [ ] Run `npm run dev`
- [ ] App window opens
- [ ] No white screen
- [ ] Menu bar visible (About, Guide, Workflow, Settings, Upload)

## UI Verification

### About Tab
- [ ] Tab opens
- [ ] Company info displays
- [ ] Version shows "0.1.0"
- [ ] Build type shows "Unlimited - Nội bộ"

### Guide Tab
- [ ] Tab opens
- [ ] 10 sections visible
- [ ] Collapse/expand works
- [ ] Vietnamese text displays correctly

### Workflow Tab
- [ ] Tab opens
- [ ] Workflow Controls form visible
- [ ] All dropdowns work (Language, Style, Type, Ratio, Model, Count)
- [ ] NEW/Save/Delete buttons visible
- [ ] Characters table visible
- [ ] Scenes table visible
- [ ] Prompts table visible
- [ ] Videos table visible
- [ ] Logs viewer visible
- [ ] Auto-refresh toggles work

### Settings Tab
- [ ] Tab opens
- [ ] All 5 sections visible
- [ ] Chrome Profile Path input works
- [ ] API Keys textareas work
- [ ] Wait Times inputs work (9 fields)
- [ ] Naming Convention inputs work (3 fields)
- [ ] VEO3 Profile dropdown works
- [ ] New/Open/Delete buttons visible
- [ ] Import Cookie button visible
- [ ] Save button works

### Upload Tab
- [ ] Tab opens
- [ ] Video file selector works
- [ ] Accounts dropdown works
- [ ] Caption textarea works
- [ ] Hashtags input works
- [ ] Schedule datepicker works
- [ ] Watermark/Frame selectors work
- [ ] Social Accounts table visible
- [ ] Upload History table visible
- [ ] Create Upload Task button works

## Backend Verification

### Database
- [ ] `data/` folder created
- [ ] `autoveo3.db` file exists
- [ ] Open with DB Browser (optional)
- [ ] 10 tables visible: workflows, characters, scenes, prompts, videos, veo_profiles, settings, logs, social_accounts, upload_tasks

### Logs
- [ ] `logs/` folder created
- [ ] `main.log` file exists
- [ ] `error.log` file exists (may be empty)
- [ ] Can read log files
- [ ] Timestamps are correct

### Settings
- [ ] Open Settings tab
- [ ] Default settings loaded
- [ ] Change a setting
- [ ] Click Save
- [ ] Reload app (`npm run dev` again)
- [ ] Settings persisted

### IPC Communication
- [ ] Open DevTools (View > Toggle Developer Tools)
- [ ] Go to Console tab
- [ ] No red errors
- [ ] Try creating a workflow
- [ ] Check Network tab for IPC calls
- [ ] Should see successful calls

## Functionality Tests

### Workflow Management
- [ ] Click NEW button
- [ ] Enter workflow name
- [ ] Fill all fields
- [ ] Click Save
- [ ] Workflow saved to dropdown
- [ ] Select workflow from dropdown
- [ ] Fields populate correctly
- [ ] Click Delete
- [ ] Workflow removed

### Settings Management
- [ ] Change Chrome profile path
- [ ] Add fake API key
- [ ] Change wait times
- [ ] Click Save
- [ ] Reload app
- [ ] Settings still there

### Real-time Logs
- [ ] Logs viewer shows logs
- [ ] Perform an action (create workflow)
- [ ] New log appears immediately
- [ ] Timestamp is current
- [ ] Level is correct (info/success/warning/error)
- [ ] Click Clear Logs
- [ ] Logs cleared

### File Dialogs
- [ ] Click Browse in Download Folder
- [ ] Folder picker opens
- [ ] Select folder
- [ ] Path appears in input
- [ ] Click Browse in Upload Video
- [ ] File picker opens
- [ ] Select video file
- [ ] Path appears

## TypeScript Check

```bash
npx tsc --noEmit
```

- [ ] No compile errors (warnings OK)
- [ ] All types resolved
- [ ] No 'any' implicit errors

## Build Test

```bash
npm run build
```

- [ ] Build completes
- [ ] `dist/` folder created
- [ ] Build artifacts present

### Windows Build (if on Windows)

```bash
npm run build:win
```

- [ ] Build completes
- [ ] `.exe` file created in `dist/`
- [ ] Installer size reasonable (100-300MB)

### macOS Build (if on macOS)

```bash
npm run build:mac
```

- [ ] Build completes
- [ ] `.dmg` file created in `dist/`
- [ ] App bundle created

## Integration Tests (Manual)

### API Integration (requires real keys)
- [ ] Add Gemini API key in Settings
- [ ] Create workflow with AI
- [ ] AI generates characters (check logs)
- [ ] Characters appear in table
- [ ] AI generates scenes
- [ ] Scenes appear in table
- [ ] AI generates prompts
- [ ] Prompts appear in table

### VEO3 Profile (requires Google account)
- [ ] Click New Profile
- [ ] Enter name and email
- [ ] Click Save
- [ ] Profile appears in dropdown
- [ ] Select profile
- [ ] Profile is active

### Video Processing (requires FFmpeg)
- [ ] Check FFmpeg installed: `ffmpeg -version`
- [ ] If not: macOS `brew install ffmpeg`, Windows download from ffmpeg.org
- [ ] Create dummy video files for testing

## Common Issues & Fixes

### Issue: App doesn't start
**Fix**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: White screen
**Fix**: 
- Check DevTools Console for errors
- Check `logs/error.log`
- Verify all files created correctly

### Issue: Database errors
**Fix**:
```bash
rm -rf data/
npm run dev  # Database will recreate
```

### Issue: TypeScript errors
**Fix**:
- Expected before `npm install`
- After install, should resolve
- If not, check `tsconfig.json`

### Issue: Build fails
**Fix**:
- Check disk space
- Check Node.js version
- Try `npm run build -- --clean`

## Performance Check

- [ ] App opens in < 5 seconds
- [ ] Tab switching is instant
- [ ] Forms respond immediately
- [ ] No UI lag
- [ ] Memory usage < 500MB
- [ ] CPU usage < 10% when idle

## Security Check

- [ ] No credentials in code
- [ ] API keys stored in database (not code)
- [ ] Cookies encrypted (TODO in production)
- [ ] No console.log with sensitive data

## Final Verification

- [ ] All tabs work
- [ ] All buttons work
- [ ] All forms work
- [ ] All tables work
- [ ] Logs display
- [ ] Settings persist
- [ ] No console errors
- [ ] No red errors in DevTools
- [ ] App can be closed and reopened
- [ ] Data persists between sessions

## Sign-off

**Tested By**: _________________  
**Date**: _________________  
**Node Version**: _________________  
**OS**: _________________  
**Status**: ⭐ PASS / ❌ FAIL  

**Notes**:
```
Write any issues or observations here...
```

---

## Next Steps After Verification

If ALL items checked ✅:
1. **Read QUICKSTART.md** for usage guide
2. **Implement VEO3 selectors** (see IMPLEMENTATION_STATUS.md)
3. **Test with real API keys**
4. **Start development**

If FAILED ❌:
1. **Check logs** in `logs/` folder
2. **Check DevTools Console**
3. **Re-read SETUP.md**
4. **Ask for help** with specific error messages

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-XX
