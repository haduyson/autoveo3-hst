# AUTOVEO3-HST Project Instructions

## Project Overview
AUTOVEO3-HST is a cross-platform desktop application for automating video creation using Google VEO3, with multi-platform video upload capabilities (TikTok, YouTube, Facebook Reels, Zalo, X/Twitter).

**Primary Technologies:**
- Electron (cross-platform desktop framework)
- React + TypeScript (UI)
- Node.js (backend/automation)
- Python (video processing, AI integration)
- FFmpeg (video merge, watermark)
- Selenium/Playwright (browser automation)

**Current Phase:** Phase 1 - Windows Unlimited version

## Architecture Guidelines

### Project Structure
autoveo3-hst/
├── src/
│ ├── main/ # Electron main process
│ ├── renderer/ # React UI components
│ ├── services/ # Business logic (workflow, upload, etc.)
│ ├── automation/ # Browser automation scripts
│ ├── video/ # Video processing (FFmpeg wrapper)
│ └── utils/ # Helper functions
├── resources/ # Assets, icons, watermarks
├── scripts/ # Build and deployment scripts
└── tests/ # Unit and integration tests


### Component Organization
- Keep components under 300 lines
- One component per file
- Use functional components with hooks
- Separate business logic into services

### State Management
- Use React Context for global state (workflow, settings, profiles)
- Use local state for UI-only concerns
- Implement custom hooks for reusable logic

## Coding Standards

### Language Preferences
- **JavaScript/TypeScript:** Use TypeScript for all new code
- **Python:** Use for video processing and AI API integration
- **Naming:**
  - Components: PascalCase (e.g., `WorkflowPanel.tsx`)
  - Functions: camelCase (e.g., `createWorkflow()`)
  - Constants: UPPER_SNAKE_CASE (e.g., `MAX_VIDEO_COUNT`)
  - Files: kebab-case for utilities (e.g., `cookie-manager.ts`)

### TypeScript Guidelines
// Always define types for props and state
interface WorkflowPanelProps {
workflowId: string;
onSave: (data: WorkflowData) => void;
}

// Use type inference where obvious
const videoCount = 5; // inferred as number

// Prefer interfaces over types for objects
interface VideoConfig {
duration: number;
ratio: '16:9' | '9:16';
style: VideoStyle;
}


### Error Handling
// Always use try-catch for async operations
try {
const result = await createVideo(prompt);
logSuccess('Video created', result);
} catch (error) {
logError('Failed to create video', error);
showUserNotification('Video creation failed. Please try again.');
// Never swallow errors silently
}


### Logging
// Use structured logging with timestamps
import { logger } from '@/utils/logger';

logger.info('Workflow started', { workflowId, profileId });
logger.error('API request failed', { endpoint, error, retryCount });

// Format: YYYY-MM-DD HH:mm:ss: [LEVEL] message
// Example: 2025-11-12 14:30:15: [INFO] Đã tạo workflow: Demo

## API Integration

### VEO3 Integration

// Always handle cookie expiration
async function callVEO3API(prompt: string, cookie: string) {
try {
const response = await fetch(VEO3_ENDPOINT, {
headers: { Cookie: cookie }
});
if (response.status === 401) {
  throw new CookieExpiredError('Cookie expired, re-login required');
}

return response.json();
} catch (error) {
// Implement retry logic with exponential backoff
}
}


### Gemini/OpenAI API
// Rotate API keys when quota exceeded
class APIKeyManager {
private keys: string[];
private currentIndex = 0;

async callAPI(prompt: string) {
const key = this.keys[this.currentIndex];
try {
return await geminiAPI.generate(prompt, key);
} catch (error) {
if (isQuotaExceeded(error)) {
this.currentIndex = (this.currentIndex + 1) % this.keys.length;
return this.callAPI(prompt); // Retry with next key
}
throw error;
}
}
}

## Video Processing

### FFmpeg Usage

Always validate video files before processing
def merge_videos(video_paths: List[str], output_path: str) -> bool:
"""Merge multiple 8s videos into one"""
if not all(os.path.exists(p) for p in video_paths):
raise FileNotFoundError("One or more video files not found")
# Create concat file
concat_file = create_concat_list(video_paths)

# Merge with FFmpeg
cmd = [
    'ffmpeg', '-f', 'concat', '-safe', '0',
    '-i', concat_file,
    '-c', 'copy', output_path
]

result = subprocess.run(cmd, capture_output=True)
return result.returncode == 0

### Watermark Implementation
def add_watermark(video_path: str, watermark_path: str, ratio: str) -> str:
"""Add watermark based on video ratio"""
# Auto-detect ratio if not provided
if not ratio:
ratio = detect_video_ratio(video_path)

# Position watermark based on ratio
position = 'overlay=W-w-10:H-h-10' if ratio == '16:9' else 'overlay=10:H-h-10'

output_path = video_path.replace('.mp4', '_watermarked.mp4')
cmd = [
    'ffmpeg', '-i', video_path, '-i', watermark_path,
    '-filter_complex', position,
    output_path
]
subprocess.run(cmd, check=True)
return output_path
## UI/UX Guidelines

### Button States

// Always show loading state for async actions
<Button
onClick={handleStart}
disabled={isProcessing || !isValid}
loading={isProcessing}

{isProcessing ? 'Processing...' : 'START'}
</Button>

### Form Validation
// Validate before submission
const validateWorkflow = (data: WorkflowData): ValidationResult => {
const errors: string[] = [];

if (!data.prompt.trim()) {
errors.push('Content/Idea is required');
}

if (data.duration < 8 || data.duration > 300) {
errors.push('Duration must be between 8 and 300 seconds');
}

return { isValid: errors.length === 0, errors };
};

### Real-time Updates
// Use auto-update intervals as specified by user
useEffect(() => {
if (autoUpdateEnabled && autoUpdateInterval > 0) {
const intervalId = setInterval(() => {
refreshData();
}, autoUpdateInterval * 1000);
return () => clearInterval(intervalId);
}
}, [autoUpdateEnabled, autoUpdateInterval]);


## File Operations

### Import/Export
// Support both .txt and .json for cookies
async function importCookies(filePath: string): Promise<CookieData[]> {
const content = await fs.readFile(filePath, 'utf-8');
const ext = path.extname(filePath);

if (ext === '.json') {
return JSON.parse(content);
} else if (ext === '.txt') {
// Parse line by line: email|cookie_string
return content.split('\n')
.filter(line => line.trim())
.map(line => {
const [email, cookie] = line.split('|');
return { email: email.trim(), cookie: cookie.trim() };
});
}

throw new Error('Unsupported file format. Use .txt or .json');
}

### File Paths
// Always use path.join for cross-platform compatibility
import path from 'path';

// Good
const configPath = path.join(app.getPath('userData'), 'config.json');

// Bad - hardcoded Windows paths
const configPath = 'C:\Users\data\config.json'; // DON'T DO THIS


## Testing Requirements

### Unit Tests
// Test all critical business logic
describe('WorkflowService', () => {
it('should create workflow with valid data', async () => {
const workflow = await workflowService.create(validData);
expect(workflow.id).toBeDefined();
expect(workflow.status).toBe('created');
});

it('should throw error for invalid prompt', async () => {
await expect(workflowService.create({ prompt: '' }))
.rejects.toThrow('Prompt is required');
});
});


### Integration Tests
// Test multi-account scenarios
it('should handle multiple VEO3 accounts simultaneously', async () => {
const accounts = [account1, account2, account3];
const results = await Promise.all(
accounts.map(acc => createVideo(prompt, acc.cookie))
);

expect(results).toHaveLength(3);
expect(results.every(r => r.status === 'success')).toBe(true);
});

## Security Guidelines

### Sensitive Data
// Never log sensitive data
logger.info('API call made', {
endpoint: url,
// Don't log: apiKey, cookie, password
});

// Encrypt cookies and API keys before storing
import { encrypt, decrypt } from '@/utils/crypto';

const encryptedCookie = encrypt(cookieString, masterKey);
await storage.set('cookies', encryptedCookie);

### Input Sanitization
// Sanitize all user inputs before processing
import { sanitize } from '@/utils/sanitizer';

const safePrompt = sanitize(userInput, {
allowedTags: [], // No HTML
maxLength: 5000
});

## Performance Optimization

### Concurrent Operations
// Limit concurrent video generation
import pLimit from 'p-limit';

const limit = pLimit(5); // Max 5 concurrent operations

const videos = await Promise.all(
prompts.map(prompt =>
limit(() => generateVideo(prompt))
)
);

### Memory Management
// Clean up resources after use
class VideoProcessor {
private tempFiles: string[] = [];

async process(video: string) {
const tempFile = await this.createTempFile(video);
this.tempFiles.push(tempFile);
// ... processing
}

cleanup() {
this.tempFiles.forEach(file => fs.unlinkSync(file));
this.tempFiles = [];
}
}

## Vietnamese Localization

### UI Text
// Use Vietnamese for all user-facing text
const messages = {
workflow: {
created: 'Đã tạo workflow',
started: 'Đã bắt đầu workflow',
completed: 'Hoàn thành workflow',
failed: 'Workflow thất bại'
},
video: {
generating: 'Đang tạo video',
merging: 'Đang ghép video',
completed: 'Đã hoàn thành'
}
};


### Log Messages
// Logs in Vietnamese as per spec
logger.info(Đã lưu Gemini API Key vào ${filePath});
logger.info(Đang gửi prompt ${index}, Đang xử lý ${current}/${total});
logger.info(Đã ghép xong video: ${outputPath});


## Common Pitfalls to Avoid

1. **Don't block the UI thread** - Use workers for heavy operations
2. **Don't hardcode paths** - Use path.join and app.getPath()
3. **Don't ignore error cases** - Handle all promise rejections
4. **Don't store sensitive data in plain text** - Always encrypt
5. **Don't forget to cleanup** - Close connections, delete temp files
6. **Don't skip validation** - Validate all user inputs
7. **Don't assume success** - Check status codes and responses

## Phase-Specific Notes

### Current Phase: Windows Unlimited
- Focus on stability over features
- No license checks required
- Full logging for debugging
- Test with multiple VEO3 accounts
- Optimize for Windows 10/11

### Future Phases
- Phase 2: Port to MacOS (adjust paths, shortcuts, notifications)
- Phase 3: Add license management (Machine ID, validation, expiry)

## Questions to Consider

When implementing new features, ask:
1. Is this cross-platform compatible?
2. Have I handled all error cases?
3. Is sensitive data encrypted?
4. Are there proper logs for debugging?
5. Can this work with multiple accounts simultaneously?
6. Is the UI responsive during this operation?
7. Have I added tests for this feature?
