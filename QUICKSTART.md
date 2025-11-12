# 🚀 AUTOVEO3-HST - Quick Start Guide

## Bước 1: Cài Đặt Dependencies

```bash
cd /Users/haduyson/Desktop/AUTOVEO3-HST/Copilot
npm install
```

**Lưu ý**: Việc cài đặt sẽ mất 5-10 phút vì có nhiều dependencies lớn (Electron, Puppeteer, React, etc.)

## Bước 2: Chạy Development Mode

```bash
npm run dev
```

App sẽ mở tự động. Nếu không, kiểm tra terminal để xem có lỗi gì không.

## Bước 3: Khám Phá App

### Tab 1: About
- Thông tin công ty
- Version
- Hotline

### Tab 2: Guide
- Hướng dẫn sử dụng đầy đủ
- 10 phần chi tiết

### Tab 3: Workflow ⭐ (Tab Chính)
Đây là tab quan trọng nhất:

1. **Workflow Controls** (Trên cùng):
   - Chọn hoặc tạo workflow mới
   - Nhập Content/Idea
   - Chọn AI Model (Gemini/OpenAI)
   - Chọn Language, Style
   - Cấu hình video: Type, Ratio, Model, Count
   - Chọn Download folder
   - Bật/tắt Background music

2. **Characters & Scenes** (Giữa):
   - Hiển thị nhân vật AI tạo ra
   - Hiển thị cảnh quay AI tạo ra
   - Auto-refresh mỗi 10-60 giây

3. **Prompts** (Dưới):
   - Hiển thị prompts cho VEO3
   - Upload file prompts TXT

4. **Videos** (Dưới nữa):
   - Hiển thị video đang tạo
   - Status tracking
   - Merge video button
   - Open merged video

5. **Logs** (Cuối):
   - Real-time logs
   - Color-coded levels
   - Clear logs button

### Tab 4: Settings ⚙️
Configure toàn bộ app:

1. **General**:
   - Chrome profile path
   - Prompt mode
   - Download mode

2. **API Keys**:
   - Gemini API Keys (nhiều keys, mỗi dòng 1 key)
   - OpenAI API Key

3. **Wait Times**:
   - Thời gian chờ cho các thao tác
   - Video generation wait
   - Error retry wait
   - Download wait

4. **Naming**:
   - Prefix cho workflow
   - Prefix cho video
   - Prefix cho image

5. **VEO3 Profiles**:
   - Tạo profile mới
   - Import cookie từ file
   - Login Gmail
   - Open VEO3 Flow

### Tab 5: Upload 📤
Upload video lên social media:

1. **Select video file**
2. **Choose accounts** (TikTok, YouTube, Facebook, Zalo, X)
3. **Enter caption & hashtags**
4. **Schedule** (optional)
5. **Add watermark/frame** (optional)
6. **Create upload task**

View history và retry failed uploads.

## Bước 4: Cấu Hình API Keys

### Gemini API (Recommended)
1. Truy cập: https://makersuite.google.com/app/apikey
2. Tạo API key mới
3. Copy key
4. Paste vào Settings > API Keys > Gemini API Keys
5. Có thể thêm nhiều keys (mỗi dòng 1 key)

### OpenAI API (Alternative)
1. Truy cập: https://platform.openai.com/api-keys
2. Tạo API key mới
3. Copy key
4. Paste vào Settings > API Keys > OpenAI API Key

**Save** để lưu settings.

## Bước 5: Tạo VEO3 Profile

1. Vào **Settings tab**
2. Scroll xuống **VEO3 Profile Management**
3. Click **New Profile**
4. Nhập tên profile
5. Click **Login Gmail**
   - Browser sẽ mở
   - Login Gmail của bạn
   - Hoàn thành 2FA nếu có
6. Click **Open VEO3 Flow**
   - Truy cập VEO3
   - Chấp nhận terms
7. Click **Save Cookie**
   - Cookie sẽ được lưu
   - Profile active

**Alternative**: Import cookie từ file TXT/JSON

## Bước 6: Tạo Workflow Đầu Tiên

1. Vào **Workflow tab**
2. Click **NEW** button
3. Nhập thông tin:
   - **Workflow Name**: "Test Video 1"
   - **Content/Idea**: "Một con mèo đang chơi với bóng len màu đỏ trong phòng khách ấm cúng"
   - **AI Model**: Gemini
   - **Language**: Tiếng Việt
   - **Style**: 3D Pixar
   - **Type**: Text to Video
   - **Ratio**: 16:9
   - **Model**: Veo 3.1 - Quality
   - **Count**: 2
   - **Download Folder**: Browse và chọn folder
4. Click **Save**

## Bước 7: Chạy Workflow

1. Click **Start Workflow**
2. App sẽ:
   - Generate characters (AI) ✨
   - Generate scenes (AI) ✨
   - Generate prompts (AI) ✨
   - Submit prompts to VEO3 🎬
   - Monitor video status 👀
   - Download videos when ready ⬇️
   - Merge videos into one 🎞️

3. Theo dõi tiến trình trong:
   - **Logs** (real-time updates)
   - **Videos** (status changes)

## Bước 8: Upload Video

1. Vào **Upload tab**
2. Click **Browse** để chọn video (hoặc video vừa merge)
3. Select social accounts
4. Enter caption: "Check out my AI-generated video! 🎥✨"
5. Enter hashtags: "#AI #VEO3 #VideoGeneration"
6. (Optional) Schedule upload
7. (Optional) Add watermark/frame
8. Click **Create Upload Task**
9. App sẽ upload tự động

## 🐛 Troubleshooting

### App không mở?
```bash
# Check logs
cat logs/main.log
cat logs/error.log
```

### TypeScript errors?
```bash
# Normal trước khi npm install
npm install
```

### Database errors?
```bash
# Xóa database và tạo lại
rm -rf data/
npm run dev
```

### VEO3 không hoạt động?
- Check Settings > VEO3 Profile có active không
- Check cookie còn valid không
- Try login lại Gmail

### AI không generate?
- Check API keys valid chưa
- Check internet connection
- Check logs để xem error message

### Video không download?
- Check download folder có quyền write không
- Check disk space
- Check VEO3 video đã hoàn thành chưa

## 📚 Tài Liệu Khác

- **README.md**: Project overview
- **SETUP.md**: Chi tiết cài đặt
- **DEVELOPMENT.md**: Architecture
- **HANDOVER.md**: Handover checklist
- **IMPLEMENTATION_STATUS.md**: Tình trạng implement
- **PROJECT_SUMMARY.md**: Tổng quan project

## 🎯 Next Steps

1. **Test full workflow**: Create → Generate → Submit → Download
2. **Implement VEO3 selectors**: Cần DevTools để tìm selectors
3. **Test social upload**: TikTok, YouTube, etc.
4. **Build Windows installer**: `npm run build:win`

## 💡 Tips

- **API Keys**: Dùng nhiều Gemini keys để tránh rate limit
- **Prompt Mode**: Resume để tiếp tục từ lần trước
- **Auto-refresh**: Bật để real-time updates
- **Logs**: Check logs thường xuyên để debug
- **Backup**: Backup `data/` folder thường xuyên

## 🎉 Chúc Bạn Thành Công!

Nếu gặp vấn đề, check documentation hoặc logs để debug.

Happy video creating! 🎬✨
