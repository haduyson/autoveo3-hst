# VEO3 UI Selectors Documentation

## Overview
This document contains CSS selectors and automation strategies for Google's VEO3 Flow interface.

**URL**: https://labs.google/fx/vi/tools/flow

**Last Updated**: 2025-11-12

---

## ⚠️ Important Notes

1. **Selectors may change**: Google can update VEO3 UI anytime, breaking automation
2. **Headless mode**: May not work due to bot detection
3. **Rate limiting**: Google may limit requests per account
4. **Login required**: Must be logged into Gmail first

---

## UI Selectors (To be documented)

### Login Flow

#### Gmail Login Page
```javascript
// Email input
const emailInput = 'input[type="email"]';
// Next button
const emailNextButton = '#identifierNext';

// Password input
const passwordInput = 'input[type="password"]';
// Password next button
const passwordNextButton = '#passwordNext';
```

### VEO3 Flow Interface

#### Main Prompt Input
```javascript
// TODO: Inspect with DevTools and document actual selector
// Example (may not be accurate):
const promptTextarea = 'textarea[placeholder*="prompt"]';
// or
const promptTextarea = '[data-testid="prompt-input"]';
// or
const promptTextarea = '.prompt-editor textarea';
```

#### Type Selector (Text to Video / Image to Video)
```javascript
// TODO: Document actual selector
// Possible patterns:
const typeDropdown = '[role="combobox"][aria-label*="Type"]';
// or buttons
const textToVideoButton = 'button:has-text("Text to Video")';
const imageToVideoButton = 'button:has-text("Image to Video")';
```

#### Ratio Selector (16:9 / 9:16)
```javascript
// TODO: Document actual selector
// Possible patterns:
const ratio16x9 = 'button[aria-label="16:9"]';
const ratio9x16 = 'button[aria-label="9:16"]';
// or radio buttons
const ratioRadios = 'input[type="radio"][name="ratio"]';
```

#### Model Selector (Veo 3.1 / Veo 2)
```javascript
// TODO: Document actual selector
const modelVeo31Fast = 'button:contains("Veo 3.1 - Fast")';
const modelVeo31Quality = 'button:contains("Veo 3.1 - Quality")';
const modelVeo2Fast = 'button:contains("Veo 2 - Fast")';
const modelVeo2Quality = 'button:contains("Veo 2 - Quality")';
```

#### Count Selector (1-4 videos)
```javascript
// TODO: Document actual selector
const countButtons = '[role="radiogroup"] button';
// or
const count1 = 'button[aria-label="Generate 1 video"]';
const count2 = 'button[aria-label="Generate 2 videos"]';
const count3 = 'button[aria-label="Generate 3 videos"]';
const count4 = 'button[aria-label="Generate 4 videos"]';
```

#### Submit/Generate Button
```javascript
// TODO: Document actual selector
const generateButton = 'button:has-text("Generate")';
// or
const submitButton = '[type="submit"]';
// or
const createButton = 'button[aria-label*="Create"]';
```

#### Status Indicators
```javascript
// TODO: Document actual selectors
const processingStatus = '[data-status="processing"]';
const completedStatus = '[data-status="completed"]';
const failedStatus = '[data-status="failed"]';

// Progress bar
const progressBar = '[role="progressbar"]';

// Status text
const statusText = '.status-message';
```

#### Video Results
```javascript
// TODO: Document actual selectors
const videoCards = '.video-result-card';
const videoThumbnails = '.video-thumbnail img';
const videoDownloadButtons = 'button[aria-label*="Download"]';

// Individual video container
const videoContainer = (index) => `.video-result:nth-child(${index})`;
```

#### Download Button
```javascript
// TODO: Document actual selector
const downloadButton = 'button:has-text("Download")';
// or
const downloadIcon = '[aria-label="Download video"]';
// May need to right-click and "Save as"
```

---

## Automation Strategy

### Phase 1: Manual Inspection
1. Open VEO3 Flow in Chrome: https://labs.google/fx/vi/tools/flow
2. Open DevTools (F12)
3. Inspect each element above
4. Document actual selectors
5. Test selectors in Console:
   ```javascript
   document.querySelector('YOUR_SELECTOR_HERE')
   ```

### Phase 2: Puppeteer Implementation
Once selectors are documented, implement in `src/main/services/veo3.ts`:

```typescript
// Example implementation
async function submitPrompt(promptText: string, options: VideoOptions) {
  await page.waitForSelector(SELECTORS.promptTextarea);
  await page.type(SELECTORS.promptTextarea, promptText);
  
  await page.click(SELECTORS.typeDropdown);
  await page.click(SELECTORS.textToVideo);
  
  await page.click(SELECTORS.ratio16x9);
  await page.click(SELECTORS.modelVeo31Quality);
  await page.click(SELECTORS.count1);
  
  await page.click(SELECTORS.generateButton);
  
  // Wait for submission
  await page.waitForSelector(SELECTORS.processingStatus);
}
```

### Phase 3: Status Monitoring
```typescript
async function monitorStatus(videoId: string): Promise<VideoStatus> {
  while (true) {
    const status = await page.$eval(SELECTORS.statusText, el => el.textContent);
    
    if (status === 'Completed') {
      return 'completed';
    } else if (status === 'Failed') {
      return 'failed';
    }
    
    // Wait 10 seconds before checking again
    await page.waitForTimeout(10000);
  }
}
```

### Phase 4: Download
```typescript
async function downloadVideo(videoId: string, outputPath: string) {
  await page.waitForSelector(SELECTORS.downloadButton);
  
  // Set download behavior
  await (page as any)._client().send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: outputPath,
  });
  
  await page.click(SELECTORS.downloadButton);
  
  // Wait for download to complete
  await waitForDownload(outputPath);
}
```

---

## Alternative Approaches

### 1. API Approach (Preferred if available)
Check if VEO3 has an official API:
- https://ai.google.dev/
- Check network requests in DevTools for API endpoints
- If API exists, use it instead of Puppeteer

### 2. Browser Extension
Create a Chrome extension to interact with VEO3:
- More reliable than Puppeteer
- Can run in actual user browser
- Better for avoiding bot detection

### 3. Manual Semi-Automation
- User manually submits prompts
- App monitors browser and auto-downloads results
- Less automation but more reliable

---

## Troubleshooting

### Bot Detection
If Google detects automation:
- Use real Chrome profile (not headless)
- Add random delays between actions
- Use same user agent as real browser
- Solve CAPTCHAs manually

### Selectors Not Working
- Selectors changed → Re-inspect and update
- Element not loaded → Add `waitForSelector()`
- Shadow DOM → Use `page.evaluateHandle()`

### Download Issues
- Check download permissions
- Verify download path exists
- Use CDP (Chrome DevTools Protocol) for downloads
- Monitor filesystem for new files

---

## TODO Before Production

- [ ] Document all actual selectors
- [ ] Test selectors on clean account
- [ ] Implement error recovery
- [ ] Add retry logic
- [ ] Test on different VEO3 versions
- [ ] Monitor for UI changes
- [ ] Implement fallback strategies

---

## Development Workflow

1. **Research Phase** (You are here)
   - Open VEO3 manually
   - Document selectors
   - Test in Console

2. **Implementation Phase**
   - Add selectors to constants
   - Implement Puppeteer automation
   - Add error handling

3. **Testing Phase**
   - Test with sample prompts
   - Test error scenarios
   - Test on multiple accounts

4. **Production Phase**
   - Monitor for breaking changes
   - Update selectors as needed
   - Maintain documentation

---

**Document Status**: 🟡 In Progress - Selectors need to be documented

**Next Action**: Open VEO3 and use DevTools to find actual selectors
