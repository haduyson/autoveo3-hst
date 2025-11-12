# AUTOVEO3-HST Project Context

## What This Project Does

AUTOVEO3-HST automates the creation of long-form videos by:
1. Taking a text prompt/idea from the user
2. Using AI (Gemini/OpenAI) to break it into scenes with character consistency
3. Creating multiple 8-second video clips using Google VEO3
4. Merging clips into a complete video
5. Uploading to multiple social media platforms automatically

## User Workflow

User Input (Prompt)
↓
AI generates scenes + character descriptions
↓
VEO3 creates 8s clips for each scene (parallel, multiple accounts)
↓
FFmpeg merges clips + adds watermark/music
↓
User uploads to TikTok/YouTube/Facebook/etc

## Technical Architecture

### Frontend (Electron + React)
- Main window with tabs: Workflow, Upload Video, Settings, Help
- Real-time status updates and logs
- Forms for workflow configuration
- File import/export

### Backend Services (Node.js + Python)
- **Workflow Service**: Manages workflow CRUD, state
- **VEO3 Service**: Handles browser automation, cookie management, video generation
- **AI Service**: Calls Gemini/OpenAI APIs for prompt generation
- **Video Service**: FFmpeg operations (merge, watermark, music)
- **Upload Service**: Multi-platform upload automation
- **Storage Service**: Local file management, encryption

### Data Flow
User creates workflow → Save to local DB
User clicks START → Workflow Service orchestrates:

AI Service generates detailed prompts

VEO3 Service creates videos (parallel)

Video Service merges results

User uploads via Upload Service

## Key Challenges

1. **Character Consistency**: Multiple VEO3 accounts must create videos with same character appearance
   - Solution: AI generates fixed character description, included in every prompt

2. **Multi-Account Coordination**: Multiple accounts creating clips simultaneously
   - Solution: Cookie rotation, concurrent request limiting, status tracking

3. **Video Quality**: Ensuring smooth transitions when merging 8s clips
   - Solution: VEO3 provides consistent style, FFmpeg copies codec without re-encoding

4. **Platform Upload**: Different APIs/automation for each platform
   - Solution: Selenium/Playwright with platform-specific scripts

5. **Cross-Platform**: Must work on Windows and MacOS
   - Solution: Electron, path.join(), conditional logic for OS-specific features

## Current Phase: Windows Unlimited

Focus on:
- Core workflow functionality
- VEO3 integration with multiple accounts
- Video merge and watermark
- Upload to at least 2 platforms (TikTok, YouTube)
- Comprehensive logging
- Import/export features

Not yet implemented:
- License management
- MacOS version
- Auto-updates
- Advanced error recovery

## Development Priorities

1. **Stability over features**: Make core workflow bulletproof
2. **Logging**: Comprehensive logs for debugging
3. **Error handling**: Graceful degradation
4. **User feedback**: Always show what's happening
5. **Performance**: Handle 10+ concurrent video generations

## Common Operations

### Creating a Workflow
1. User fills form (prompt, style, duration, etc.)
2. Selects VEO3 profile (cookies)
3. Clicks START
4. System generates prompts via AI
5. System creates videos via VEO3
6. System merges and notifies user

### Managing Cookies
1. User creates new profile
2. Browser opens to Google login
3. User logs into VEO3
4. System captures cookies
5. Cookies encrypted and stored
6. Multiple profiles supported

### Uploading Video
1. User selects completed video
2. User logs into platforms (in-app browser)
3. User enters caption/hashtags
4. User selects accounts to upload
5. System uploads (with optional watermark)
6. System tracks status per platform

## Testing Scenarios

Must test:
- Single workflow with 1 VEO3 account
- Multiple workflows running simultaneously
- 3+ VEO3 accounts creating same character
- Import 100 prompts from file
- Merge 20+ video clips
- Upload same video to 5 platforms
- Cookie expiration handling
- Network interruption recovery
- Disk space exhaustion

## File Locations

Windows:
- User data: `%APPDATA%/AUTOVEO3-HST/`
- Workflows: `%APPDATA%/AUTOVEO3-HST/workflows/`
- Videos: `%USERPROFILE%/Videos/AUTOVEO3-HST/`
- Logs: `%APPDATA%/AUTOVEO3-HST/logs/`

MacOS (future):
- User data: `~/Library/Application Support/AUTOVEO3-HST/`
- Videos: `~/Movies/AUTOVEO3-HST/`
- Logs: `~/Library/Logs/AUTOVEO3-HST/`

## Dependencies

Critical:
- Electron: Desktop framework
- React: UI
- FFmpeg: Video processing
- Selenium/Playwright: Browser automation
- TypeScript: Type safety
- Node.js: Runtime

APIs:
- Google VEO3 (via cookie auth)
- Gemini API (prompt generation)
- OpenAI API (alternative to Gemini)
- Platform APIs (YouTube, TikTok, etc.)

## Success Metrics

Phase 1 complete when:
- ✅ Can create workflow and generate 10-scene video
- ✅ Can use 3 VEO3 accounts simultaneously
- ✅ Character consistency across all clips
- ✅ Merge works for 20+ clips
- ✅ Watermark added correctly for both ratios
- ✅ Upload works for TikTok and YouTube
- ✅ Logs show every step clearly
- ✅ Import prompts and cookies from file
- ✅ No crashes during 1-hour stress test
- ✅ User manual complete with screenshots

## Questions to Ask Before Implementing

1. Does this work on both Windows and MacOS? (or can it be made to?)
2. What happens if network fails mid-operation?
3. What happens if cookie expires during workflow?
4. How do we show progress to user?
5. Where should errors be logged?
6. Is this operation cancellable?
7. Does this need to be tested with multiple accounts?
8. Is sensitive data encrypted?

## Vietnamese Language

All user-facing text must be in Vietnamese:
- Button labels: "BẮT ĐẦU", "DỪNG", "LƯU"
- Status messages: "Đang xử lý...", "Hoàn thành"
- Logs: "Đã tạo workflow: Demo"
- Error messages: "Không thể kết nối VEO3"
- Form labels: "Nội dung/Ý tưởng", "Thời lượng"

Code/logs/comments can be in English, but anything user sees = Vietnamese.
