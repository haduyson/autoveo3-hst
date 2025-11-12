import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Input,
  InputNumber,
  Button,
  Select,
  Space,
  message,
  Divider,
  Row,
  Col,
  Dropdown,
  Modal,
  Upload,
} from 'antd';
import {
  SaveOutlined,
  FolderOutlined,
  PlusOutlined,
  DeleteOutlined,
  LoginOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { PROMPT_MODES, DOWNLOAD_MODES, DEFAULT_SETTINGS } from '@shared/constants';
import type { AppSettings } from '@shared/types';

const { TextArea } = Input;

const SettingsPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [currentProfile, setCurrentProfile] = useState<any>(null);
  const [profileModalVisible, setProfileModalVisible] = useState(false);

  useEffect(() => {
    loadSettings();
    loadProfiles();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await window.electronAPI.getSettings();
      form.setFieldsValue({
        ...settings,
        geminiApiKeys: settings.geminiApiKeys.join('\n'),
      });
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const loadProfiles = async () => {
    try {
      const data = await window.electronAPI.getAllProfiles();
      setProfiles(data || []);
    } catch (error) {
      console.error('Failed to load profiles:', error);
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // Convert geminiApiKeys từ string thành array
      const geminiApiKeys = values.geminiApiKeys
        ? values.geminiApiKeys.split('\n').filter((key: string) => key.trim())
        : [];

      const settings: Partial<AppSettings> = {
        ...values,
        geminiApiKeys,
      };

      await window.electronAPI.updateSettings(settings);
      message.success('Đã lưu cấu hình thành công');
    } catch (error) {
      message.error('Không thể lưu cấu hình');
      console.error('Failed to save settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChromeProfile = async () => {
    try {
      const folder = await window.electronAPI.selectFolder();
      if (folder) {
        form.setFieldValue('chromeProfilePath', folder);
      }
    } catch (error) {
      console.error('Failed to select folder:', error);
    }
  };

  const handleNewProfile = () => {
    setCurrentProfile(null);
    setProfileModalVisible(true);
  };

  const handleDeleteProfile = async (profileId: string) => {
    try {
      await window.electronAPI.deleteProfile(profileId);
      message.success('Đã xóa profile');
      loadProfiles();
    } catch (error) {
      message.error('Không thể xóa profile');
      console.error('Failed to delete profile:', error);
    }
  };

  const handleImportCookie = async (file: File) => {
    try {
      const text = await file.text();
      let cookies = [];

      // Check if JSON or TXT
      if (file.name.endsWith('.json')) {
        cookies = JSON.parse(text);
      } else {
        // Parse txt format: email|cookie
        cookies = text
          .split('\n')
          .filter((line) => line.trim())
          .map((line) => {
            const [email, cookie] = line.split('|');
            return { email: email.trim(), cookie: cookie.trim() };
          });
      }

      message.success(`Đã import ${cookies.length} cookies`);
      // TODO: Save cookies to database
      return false;
    } catch (error) {
      message.error('Không thể đọc file cookies');
      console.error('Failed to import cookies:', error);
      return false;
    }
  };

  const profileMenuItems = profiles.map((p) => ({
    key: p.id,
    label: (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{p.name}</span>
        <Button
          type="text"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            handleDeleteProfile(p.id);
          }}
        />
      </div>
    ),
    onClick: () => setCurrentProfile(p),
  }));

  return (
    <div className="tab-content">
      <Form
        form={form}
        layout="vertical"
        initialValues={DEFAULT_SETTINGS}
      >
        <Card title="Cấu hình chung">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Chrome Profile Path"
                name="chromeProfilePath"
              >
                <Input
                  readOnly
                  placeholder="Chọn thư mục Chrome profile"
                  addonAfter={
                    <Button
                      type="text"
                      size="small"
                      icon={<FolderOutlined />}
                      onClick={handleSelectChromeProfile}
                    />
                  }
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Prompt Mode" name="promptMode">
                <Select options={[...PROMPT_MODES]} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Download Mode" name="downloadMode">
                <Select options={[...DOWNLOAD_MODES]} />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        <Card title="API Keys" style={{ marginTop: 16 }}>
          <Form.Item
            label="Gemini API Keys (mỗi dòng một key)"
            name="geminiApiKeys"
            help="Nhập nhiều API key để tự động xoay vòng khi hết quota"
          >
            <TextArea
              rows={5}
              placeholder="AIza..."
            />
          </Form.Item>

          <Form.Item label="OpenAI API Key (Optional)" name="openaiApiKey">
            <Input.Password placeholder="sk-..." />
          </Form.Item>
        </Card>

        <Card title="Wait Times (giây)" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="WAIT_GEN_VIDEO" name="WAIT_GEN_VIDEO">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="WAIT_GEN_IMAGE" name="WAIT_GEN_IMAGE">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="WAIT_IF_ERROR" name="WAIT_IF_ERROR">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="WAIT_DOW_VIDEO" name="WAIT_DOW_VIDEO">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="WAIT_RESEND_VIDEO" name="WAIT_RESEND_VIDEO">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="WAIT_RESEND_IMAGE" name="WAIT_RESEND_IMAGE">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="WAIT_RANDOM_VIDEO" name="WAIT_RANDOM_VIDEO">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="WAIT_RANDOM_IMAGE" name="WAIT_RANDOM_IMAGE">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="NUMBER_REQUEST_DOW" name="NUMBER_REQUEST_DOW">
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        <Card title="Naming Convention" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="SHORT_WORKFLOW_NAME" name="SHORT_WORKFLOW_NAME">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="SHORT_VIDEO_NAME" name="SHORT_VIDEO_NAME">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="SHORT_IMAGE_NAME" name="SHORT_IMAGE_NAME">
                <Input />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        <Card title="VEO3 Profiles" style={{ marginTop: 16 }}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Space>
              <span>Profile đang sử dụng:</span>
              <Dropdown
                menu={{ items: profileMenuItems }}
                trigger={['click']}
              >
                <Button>
                  {currentProfile?.name || 'Chọn profile'} <span style={{ marginLeft: 8 }}>▼</span>
                </Button>
              </Dropdown>
              <Button
                icon={<PlusOutlined />}
                type="primary"
                onClick={handleNewProfile}
              >
                New Profile
              </Button>
              <Button
                icon={<LoginOutlined />}
                disabled={!currentProfile}
              >
                Open Profile
              </Button>
              <Button
                icon={<DeleteOutlined />}
                danger
                disabled={!currentProfile}
                onClick={() => currentProfile && handleDeleteProfile(currentProfile.id)}
              >
                Delete Profile
              </Button>
            </Space>

            <Divider />

            <Space>
              <span>Import Cookie:</span>
              <Upload
                accept=".txt,.json"
                showUploadList={false}
                beforeUpload={handleImportCookie}
              >
                <Button icon={<UploadOutlined />}>Import Cookie File</Button>
              </Upload>
            </Space>

            {currentProfile && (
              <Card size="small" style={{ background: '#f5f5f5' }}>
                <p><strong>Name:</strong> {currentProfile.name}</p>
                <p><strong>Email:</strong> {currentProfile.email}</p>
                <p><strong>Status:</strong> {currentProfile.isActive ? '✓ Active' : '✗ Inactive'}</p>
              </Card>
            )}
          </Space>
        </Card>

        <Divider />

        <Button
          type="primary"
          size="large"
          icon={<SaveOutlined />}
          onClick={handleSave}
          loading={loading}
        >
          Save Setting
        </Button>
      </Form>

      {/* Profile Modal - TODO: Implement */}
      <Modal
        title="Tạo Profile VEO3 mới"
        open={profileModalVisible}
        onCancel={() => setProfileModalVisible(false)}
        footer={null}
      >
        <p>TODO: Implement profile creation flow</p>
      </Modal>
    </div>
  );
};

export default SettingsPage;
