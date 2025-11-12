import React from 'react';
import { Typography, Card, Collapse, Space } from 'antd';
import {
  QuestionCircleOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  CloudUploadOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const GuidePage: React.FC = () => {
  return (
    <div className="tab-content">
      <Title level={3}>
        <QuestionCircleOutlined /> Hướng dẫn sử dụng AUTOVEO3-HST
      </Title>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Collapse defaultActiveKey={['1']}>
          {/* Giới thiệu */}
          <Panel header="1. Giới thiệu chung" key="1">
            <Paragraph>
              AUTOVEO3-HST là phần mềm tự động tạo video từ VEO3 và upload lên nhiều nền tảng mạng xã hội.
              Phần mềm giúp bạn:
            </Paragraph>
            <ul>
              <li>Tự động tạo video từ ý tưởng bằng AI (Gemini/OpenAI)</li>
              <li>Quản lý nhiều workflow và profile VEO3</li>
              <li>Ghép và chỉnh sửa video tự động</li>
              <li>Upload video lên TikTok, YouTube, Facebook, Zalo, X</li>
              <li>Theo dõi tiến trình real-time</li>
            </ul>
          </Panel>

          {/* Cài đặt ban đầu */}
          <Panel header="2. Cài đặt ban đầu" key="2">
            <Title level={5}>
              <SettingOutlined /> Cấu hình Settings
            </Title>
            <Paragraph>
              <strong>Bước 1:</strong> Chuyển sang tab <Text code>Settings</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Nhập Gemini API Keys (mỗi dòng một key)
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Chọn Chrome Profile Path
            </Paragraph>
            <Paragraph>
              <strong>Bước 4:</strong> Điều chỉnh các thời gian chờ (Wait times)
            </Paragraph>
            <Paragraph>
              <strong>Bước 5:</strong> Nhấn <Text code>Save Setting</Text>
            </Paragraph>
          </Panel>

          {/* Tạo Profile VEO3 */}
          <Panel header="3. Tạo Profile VEO3" key="3">
            <Paragraph>
              <strong>Bước 1:</strong> Trong tab Settings, nhấn <Text code>New Profile</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Nhập tên Profile
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Nhấn <Text code>Login Gmail</Text> để đăng nhập tài khoản Google
            </Paragraph>
            <Paragraph>
              <strong>Bước 4:</strong> Nhấn <Text code>Mở Flow VEO3</Text> để truy cập VEO3
            </Paragraph>
            <Paragraph>
              <strong>Bước 5:</strong> Nhấn <Text code>Xác nhận và lưu cookie</Text>
            </Paragraph>
            <Paragraph>
              <strong>Lưu ý:</strong> Bạn có thể tạo nhiều Profile để sử dụng nhiều tài khoản VEO3
            </Paragraph>
          </Panel>

          {/* Tạo và chạy Workflow */}
          <Panel header="4. Tạo và chạy Workflow" key="4">
            <Title level={5}>
              <PlayCircleOutlined /> Workflow Management
            </Title>
            <Paragraph>
              <strong>Bước 1:</strong> Chuyển sang tab <Text code>Workflow</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Nhấn <Text code>NEW</Text> để tạo workflow mới
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Điền thông tin:
              <ul>
                <li><strong>Content/Idea:</strong> Ý tưởng video của bạn</li>
                <li><strong>AI Model:</strong> Chọn Gemini hoặc OpenAI</li>
                <li><strong>Language:</strong> Ngôn ngữ (mặc định Tiếng Việt)</li>
                <li><strong>Style:</strong> Phong cách video (3D Pixar, Realistic, ...)</li>
                <li><strong>Duration:</strong> Độ dài video (giây)</li>
                <li><strong>Ratio:</strong> Tỷ lệ 16:9 hoặc 9:16</li>
                <li><strong>Model:</strong> Chọn Veo 3.1 hoặc Veo 2</li>
                <li><strong>Count:</strong> Số video muốn tạo (1-4)</li>
              </ul>
            </Paragraph>
            <Paragraph>
              <strong>Bước 4:</strong> Chọn VEO Profile
            </Paragraph>
            <Paragraph>
              <strong>Bước 5:</strong> Chọn thư mục lưu video
            </Paragraph>
            <Paragraph>
              <strong>Bước 6:</strong> Nhấn <Text code>SAVE</Text> để lưu
            </Paragraph>
            <Paragraph>
              <strong>Bước 7:</strong> Nhấn <Text code>START</Text> để chạy workflow
            </Paragraph>
            <Paragraph>
              <strong>Bước 8:</strong> Theo dõi tiến trình tại mục <Text code>Logs</Text>
            </Paragraph>
          </Panel>

          {/* Import Prompts */}
          <Panel header="5. Import Prompts từ file" key="5">
            <Paragraph>
              <strong>Bước 1:</strong> Tạo file .txt với mỗi dòng là một prompt
            </Paragraph>
            <Paragraph>
              <strong>Ví dụ file prompts.txt:</strong>
              <pre style={{ background: '#f5f5f5', padding: 12, borderRadius: 4 }}>
{`A beautiful sunset over the ocean
A futuristic city at night
A cute cat playing with toys`}
              </pre>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Trong tab Workflow, mục Prompts, nhấn <Text code>Upload Prompts File</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Chọn file prompts.txt
            </Paragraph>
            <Paragraph>
              <strong>Bước 4:</strong> Nhấn <Text code>Apply</Text> để áp dụng
            </Paragraph>
          </Panel>

          {/* Merge Video */}
          <Panel header="6. Ghép video" key="6">
            <Paragraph>
              <strong>Bước 1:</strong> Sau khi workflow hoàn thành, các video sẽ hiển thị trong mục <Text code>Video Created</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Nhấn <Text code>Merge Video</Text> để ghép tất cả video lại
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Nhấn <Text code>Open The Merged Video</Text> để xem video đã ghép
            </Paragraph>
          </Panel>

          {/* Upload lên mạng xã hội */}
          <Panel header="7. Upload video lên mạng xã hội" key="7">
            <Title level={5}>
              <CloudUploadOutlined /> Upload Management
            </Title>
            <Paragraph>
              <strong>Bước 1:</strong> Chuyển sang tab <Text code>Upload Video</Text>
            </Paragraph>
            <Paragraph>
              <strong>Bước 2:</strong> Đăng nhập các tài khoản mạng xã hội (TikTok, YouTube, Facebook, Zalo, X)
            </Paragraph>
            <Paragraph>
              <strong>Bước 3:</strong> Chọn video cần upload
            </Paragraph>
            <Paragraph>
              <strong>Bước 4:</strong> Chọn tài khoản/kênh đích
            </Paragraph>
            <Paragraph>
              <strong>Bước 5:</strong> Nhập caption và hashtag
            </Paragraph>
            <Paragraph>
              <strong>Bước 6:</strong> (Tùy chọn) Chọn watermark/frame để chèn vào video
            </Paragraph>
            <Paragraph>
              <strong>Bước 7:</strong> Chọn upload ngay hoặc hẹn giờ
            </Paragraph>
            <Paragraph>
              <strong>Bước 8:</strong> Nhấn <Text code>Upload</Text>
            </Paragraph>
          </Panel>

          {/* Xử lý lỗi */}
          <Panel header="8. Xử lý lỗi thường gặp" key="8">
            <Card title="❌ Lỗi: API Key không hợp lệ" style={{ marginBottom: 16 }}>
              <Paragraph>
                <strong>Nguyên nhân:</strong> Gemini API Key sai hoặc hết quota
              </Paragraph>
              <Paragraph>
                <strong>Giải pháp:</strong> Kiểm tra lại API Key trong Settings, thử key khác nếu có nhiều key
              </Paragraph>
            </Card>

            <Card title="❌ Lỗi: Không thể tạo video" style={{ marginBottom: 16 }}>
              <Paragraph>
                <strong>Nguyên nhân:</strong> Cookie VEO3 hết hạn hoặc không hợp lệ
              </Paragraph>
              <Paragraph>
                <strong>Giải pháp:</strong> Đăng nhập lại VEO Profile
              </Paragraph>
            </Card>

            <Card title="❌ Lỗi: Video không download được" style={{ marginBottom: 16 }}>
              <Paragraph>
                <strong>Nguyên nhân:</strong> Đường dẫn lưu file không tồn tại hoặc không có quyền ghi
              </Paragraph>
              <Paragraph>
                <strong>Giải pháp:</strong> Kiểm tra lại Download Folder, chọn thư mục khác
              </Paragraph>
            </Card>

            <Card title="❌ Lỗi: Upload thất bại" style={{ marginBottom: 16 }}>
              <Paragraph>
                <strong>Nguyên nhân:</strong> Cookie mạng xã hội hết hạn
              </Paragraph>
              <Paragraph>
                <strong>Giải pháp:</strong> Đăng nhập lại tài khoản mạng xã hội
              </Paragraph>
            </Card>
          </Panel>

          {/* Tips & Tricks */}
          <Panel header="9. Tips & Tricks" key="9">
            <ul>
              <li>
                <strong>Sử dụng nhiều API Key:</strong> Để tránh hết quota, hãy nhập nhiều Gemini API Key
              </li>
              <li>
                <strong>Auto Refresh:</strong> Bật tự động refresh để theo dõi tiến trình real-time
              </li>
              <li>
                <strong>Backup Cookie:</strong> Lưu cookie vào file để import lại khi cần
              </li>
              <li>
                <strong>Chạy nhiều workflow:</strong> Tạo nhiều workflow và chạy song song
              </li>
              <li>
                <strong>Hẹn giờ upload:</strong> Dùng tính năng schedule để upload vào thời điểm tối ưu
              </li>
            </ul>
          </Panel>

          {/* Liên hệ hỗ trợ */}
          <Panel header="10. Liên hệ hỗ trợ" key="10">
            <Paragraph>
              Nếu gặp vấn đề, vui lòng liên hệ:
            </Paragraph>
            <ul>
              <li>Website: <a href="https://hasontech.com" target="_blank" rel="noopener noreferrer">hasontech.com</a></li>
              <li>Email: <a href="mailto:contact@hasontech.com">contact@hasontech.com</a></li>
              <li>Hotline: [Đang cập nhật]</li>
            </ul>
          </Panel>
        </Collapse>
      </Space>
    </div>
  );
};

export default GuidePage;
