# 📝 AUTOVEO3-HST Development TODO List

Last Updated: 2024-01-XX

---

## 🚨 Critical Priority (Week 1)

### [ ] 1. Install & Verify
**Assignee**: _______  
**Estimated**: 2-4 hours

- [ ] Run `npm install`
- [ ] Fix any installation errors
- [ ] Run `npm run dev`
- [ ] Verify all tabs load
- [ ] Complete VERIFICATION_CHECKLIST.md
- [ ] Sign off on checklist

**Dependencies**: None  
**Blockers**: None

---

### [ ] 2. VEO3 Selectors Research
**Assignee**: _______  
**Estimated**: 4-8 hours

**File**: `src/main/services/veo3.ts`

- [ ] Open VEO3 Flow: https://labs.google/fx/vi/tools/flow
- [ ] Open Chrome DevTools (F12)
- [ ] Login with test Google account
- [ ] Document selectors for:
  - [ ] Prompt input field (textarea)
  - [ ] Type dropdown (Text/Image to Video)
  - [ ] Ratio selector (16:9 / 9:16)
  - [ ] Model selector (Veo 3.1/2, Fast/Quality)
  - [ ] Count selector (1-4 videos)
  - [ ] Submit button
  - [ ] Status indicator (processing/completed)
  - [ ] Download button
  - [ ] Error message container

**Create**: `docs/VEO3_SELECTORS.md` with all findings

**Dependencies**: VEO3 account access  
**Blockers**: May need VPN, 2FA setup

---

### [ ] 3. VEO3 Automation Implementation
**Assignee**: _______  
**Estimated**: 8-16 hours

**File**: `src/main/services/veo3.ts`

#### Functions to Implement:

##### [ ] submitPrompt()
- [ ] Navigate to VEO3 Flow
- [ ] Wait for page load
- [ ] Select Type (use dropdown)
- [ ] Select Ratio (click radio)
- [ ] Select Model (click radio)
- [ ] Select Count (click button)
- [ ] Enter prompt text
- [ ] Click Submit
- [ ] Wait for submission confirmation
- [ ] Return video task ID

##### [ ] monitorStatus()
- [ ] Poll video status every 10s
- [ ] Check status indicator
- [ ] Return: 'processing' | 'completed' | 'failed'
- [ ] Handle errors
- [ ] Timeout after 10 minutes

##### [ ] downloadVideo()
- [ ] Wait for "Download" button enabled
- [ ] Click Download button
- [ ] Wait for download to start
- [ ] Monitor download progress
- [ ] Return local file path
- [ ] Verify file exists and is valid

**Dependencies**: Task #2 (Selectors)  
**Blockers**: VEO3 UI changes

---

## 🔥 High Priority (Week 1-2)

### [ ] 4. AI Integration Testing
**Assignee**: _______  
**Estimated**: 4-8 hours

**File**: `src/main/services/ai.ts`

- [ ] Get Gemini API key from https://makersuite.google.com/app/apikey
- [ ] Add key to Settings page
- [ ] Test `generateCharacters()`
  - [ ] Call with sample content
  - [ ] Verify response format
  - [ ] Check character quality
- [ ] Test `generateScenes()`
  - [ ] Call with sample content + characters
  - [ ] Verify response format
  - [ ] Check scene quality
- [ ] Test `generatePrompts()`
  - [ ] Call with content + characters + scenes
  - [ ] Verify prompt quality
  - [ ] Check VEO3 compatibility
- [ ] Test multi-key rotation
  - [ ] Add 3+ keys
  - [ ] Verify rotation works
  - [ ] Check rate limiting handled
- [ ] (Optional) Test OpenAI integration

**Dependencies**: API keys  
**Blockers**: API rate limits

---

### [ ] 5. Cookie Import Implementation
**Assignee**: _______  
**Estimated**: 4-6 hours

**File**: `src/main/services/profile.ts`

##### Function: `importCookiesFromFile()`

- [ ] Read TXT file
  - [ ] Parse format: `email|cookie` per line
  - [ ] Handle empty lines
  - [ ] Handle comments (#)
- [ ] Read JSON file
  - [ ] Parse format: `[{email, cookie}]`
  - [ ] Validate structure
- [ ] Create profiles in database
  - [ ] One profile per email
  - [ ] Store cookie securely
  - [ ] Set first as active
- [ ] Handle errors
  - [ ] Invalid file format
  - [ ] Duplicate emails
  - [ ] Corrupted data
- [ ] Show success/error message

**Test Files Needed**:
```txt
# cookies.txt
user1@gmail.com|COOKIE_STRING_1
user2@gmail.com|COOKIE_STRING_2
```

```json
// cookies.json
[
  {"email": "user1@gmail.com", "cookie": "COOKIE_STRING_1"},
  {"email": "user2@gmail.com", "cookie": "COOKIE_STRING_2"}
]
```

**Dependencies**: None  
**Blockers**: None

---

### [ ] 6. Video Processing Testing
**Assignee**: _______  
**Estimated**: 4-6 hours

**File**: `src/main/services/video.ts`

#### Prerequisites:
- [ ] Install FFmpeg
  - macOS: `brew install ffmpeg`
  - Windows: Download from ffmpeg.org
- [ ] Verify: `ffmpeg -version`

#### Tests:

##### [ ] mergeVideos()
- [ ] Create 3 test videos (any format)
- [ ] Call merge function
- [ ] Verify output file created
- [ ] Play merged video
- [ ] Check no quality loss
- [ ] Test different video formats

##### [ ] detectRatio()
- [ ] Test with 16:9 video
- [ ] Test with 9:16 video
- [ ] Test with other ratios
- [ ] Verify detection accuracy

##### [ ] addWatermark()
- [ ] Create test watermark PNG
- [ ] Test on 16:9 video
- [ ] Test on 9:16 video
- [ ] Verify position correct
- [ ] Check transparency works

##### [ ] addFrame()
- [ ] Create test frame PNG
- [ ] Test on 16:9 video
- [ ] Test on 9:16 video
- [ ] Verify video scaled correctly

**Dependencies**: FFmpeg installed  
**Blockers**: None

---

## 🎯 Medium Priority (Week 2-3)

### [ ] 7. Full Workflow Integration Test
**Assignee**: _______  
**Estimated**: 8-12 hours

**End-to-End Test**:

1. [ ] Create new workflow
   - [ ] Fill all fields
   - [ ] Save to database
   - [ ] Verify saved

2. [ ] Start workflow
   - [ ] Click Start button
   - [ ] AI generates characters
   - [ ] Verify characters appear in table
   - [ ] AI generates scenes
   - [ ] Verify scenes appear in table
   - [ ] AI generates prompts
   - [ ] Verify prompts appear in table

3. [ ] VEO3 submission
   - [ ] Each prompt submits to VEO3
   - [ ] Logs show progress
   - [ ] Status updates in real-time
   - [ ] Videos appear in table

4. [ ] Video monitoring
   - [ ] Status changes: pending → processing → active → completed
   - [ ] Up to 4 results per prompt
   - [ ] Download triggers automatically
   - [ ] Local paths stored

5. [ ] Video merging
   - [ ] Click "Merge Video" button
   - [ ] FFmpeg merges all videos
   - [ ] Merged video path shown
   - [ ] Click "Open Merged Video"
   - [ ] Video plays correctly

6. [ ] Error handling
   - [ ] Test with invalid API key
   - [ ] Test with VEO3 timeout
   - [ ] Test with network error
   - [ ] Verify errors logged
   - [ ] Verify user notified

**Dependencies**: Tasks #3, #4, #6  
**Blockers**: VEO3 access, API keys

---

### [ ] 8. Social Platform Upload - TikTok
**Assignee**: _______  
**Estimated**: 16-24 hours

**Research Phase** (4 hours):
- [ ] Research TikTok upload API
- [ ] Check if API available
- [ ] If not, plan Puppeteer automation
- [ ] Document findings

**Implementation** (12-20 hours):
- [ ] Login flow
  - [ ] Navigate to TikTok
  - [ ] Enter credentials
  - [ ] Handle 2FA
  - [ ] Verify login success
  - [ ] Save cookies

- [ ] Upload flow
  - [ ] Navigate to upload page
  - [ ] Select video file
  - [ ] Wait for upload progress
  - [ ] Enter caption
  - [ ] Enter hashtags
  - [ ] Set visibility
  - [ ] Click Post
  - [ ] Wait for publish
  - [ ] Get video URL

- [ ] Error handling
  - [ ] Video too large
  - [ ] Network error
  - [ ] Login expired
  - [ ] Content violation

**Dependencies**: Task #7  
**Blockers**: TikTok account access

---

### [ ] 9. Social Platform Upload - YouTube
**Assignee**: _______  
**Estimated**: 16-24 hours

Similar structure to TikTok, with YouTube-specific requirements.

---

### [ ] 10. Social Platform Upload - Facebook Reels
**Assignee**: _______  
**Estimated**: 16-24 hours

Similar structure, Facebook-specific.

---

### [ ] 11. Social Platform Upload - Zalo
**Assignee**: _______  
**Estimated**: 16-24 hours

Research Zalo API/automation.

---

### [ ] 12. Social Platform Upload - X (Twitter)
**Assignee**: _______  
**Estimated**: 16-24 hours

Research X API/automation.

---

## 📊 Low Priority (Week 3-4)

### [ ] 13. Upload Scheduling
**Assignee**: _______  
**Estimated**: 8-12 hours

- [ ] Implement background job queue
- [ ] Check scheduled tasks every minute
- [ ] Execute when time reached
- [ ] Handle timezone correctly
- [ ] Reschedule failed tasks
- [ ] Show upcoming schedule in UI

**Dependencies**: Tasks #8-12  
**Blockers**: None

---

### [ ] 14. Performance Optimization
**Assignee**: _______  
**Estimated**: 8-16 hours

- [ ] Profile app with DevTools
- [ ] Optimize database queries
- [ ] Add database indexes
- [ ] Optimize React re-renders
- [ ] Lazy load heavy components
- [ ] Compress video processing
- [ ] Cache AI responses
- [ ] Optimize IPC calls

**Dependencies**: None  
**Blockers**: None

---

### [ ] 15. Error Recovery
**Assignee**: _______  
**Estimated**: 8-12 hours

- [ ] Implement retry logic for all services
- [ ] Add exponential backoff
- [ ] Store failed tasks for manual retry
- [ ] Show error details to user
- [ ] Auto-retry on transient errors
- [ ] Manual retry button in UI

**Dependencies**: None  
**Blockers**: None

---

### [ ] 16. Windows Build & Testing
**Assignee**: _______  
**Estimated**: 8-16 hours

- [ ] Run `npm run build:win`
- [ ] Fix any build errors
- [ ] Test installer on clean Windows PC
- [ ] Verify app installs correctly
- [ ] Test all features on Windows
- [ ] Customize installer
  - [ ] App icon
  - [ ] Splash screen
  - [ ] License agreement
  - [ ] Shortcuts
- [ ] Create installer docs

**Dependencies**: All features complete  
**Blockers**: Windows machine access

---

## 🚀 Future Phase (Phase 2 & 3)

### [ ] 17. macOS Support (Phase 2)
**Estimated**: 2-3 weeks

- [ ] macOS build configuration
- [ ] Test on macOS
- [ ] Fix macOS-specific bugs
- [ ] Code signing
- [ ] DMG installer
- [ ] macOS documentation

### [ ] 18. License System (Phase 3)
**Estimated**: 2-3 weeks

- [ ] License key generation
- [ ] License validation
- [ ] Online activation
- [ ] Trial period
- [ ] License expiration
- [ ] Usage limits

### [ ] 19. Auto-Update (Phase 3)
**Estimated**: 1-2 weeks

- [ ] Update server setup
- [ ] Auto-update client
- [ ] Version checking
- [ ] Download & install updates
- [ ] Rollback mechanism

### [ ] 20. Payment Integration (Phase 3)
**Estimated**: 2-3 weeks

- [ ] Payment gateway integration
- [ ] Subscription management
- [ ] Invoice generation
- [ ] Payment history

---

## 📋 Ongoing Tasks

### [ ] Documentation Maintenance
**Owner**: All developers

- [ ] Update docs when code changes
- [ ] Keep README.md current
- [ ] Update CHANGELOG.md
- [ ] Write code comments
- [ ] Update API documentation

### [ ] Testing
**Owner**: QA Team

- [ ] Manual testing of new features
- [ ] Regression testing
- [ ] Performance testing
- [ ] Security testing
- [ ] User acceptance testing

### [ ] Bug Fixes
**Owner**: All developers

- [ ] Monitor logs for errors
- [ ] Fix reported bugs
- [ ] Prioritize critical bugs
- [ ] Document fixes in CHANGELOG

---

## 📊 Progress Tracking

### Week 1 Goals
- [ ] Tasks #1-3 complete
- [ ] VEO3 automation working

### Week 2 Goals
- [ ] Tasks #4-6 complete
- [ ] AI integration tested
- [ ] Video processing tested

### Week 3 Goals
- [ ] Task #7 complete
- [ ] Start social upload (Task #8)

### Week 4 Goals
- [ ] TikTok upload complete
- [ ] Start other platforms

---

## 🎯 Sprint Planning

### Sprint 1 (Week 1)
**Focus**: Foundation & VEO3

- Task #1: Install & Verify
- Task #2: VEO3 Selectors
- Task #3: VEO3 Implementation

**Goal**: Working VEO3 automation

### Sprint 2 (Week 2)
**Focus**: Integration & Testing

- Task #4: AI Testing
- Task #5: Cookie Import
- Task #6: Video Processing
- Task #7: Full Workflow Test

**Goal**: End-to-end workflow working

### Sprint 3 (Week 3)
**Focus**: Social Upload

- Task #8: TikTok
- Start Task #9: YouTube

**Goal**: At least 1 platform uploading

### Sprint 4 (Week 4)
**Focus**: Complete Social Upload

- Complete remaining platforms
- Task #13: Scheduling
- Task #14: Optimization

**Goal**: All platforms working

---

## 📞 Daily Standup Questions

1. What did you complete yesterday?
2. What will you work on today?
3. Any blockers or help needed?

## 🔄 Weekly Review

1. What tasks completed this week?
2. What tasks blocked?
3. What learned?
4. Plan for next week?

---

**TODO List Version**: 1.0  
**Last Updated**: 2024-01-XX  
**Next Review**: Weekly
