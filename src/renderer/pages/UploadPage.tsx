import React, { useState, useEffect } from 'react';
import {
  Typography,
  Card,
  Row,
  Col,
  Form,
  Input,
  Select,
  Button,
  DatePicker,
  Space,
  Table,
  Tag,
  message,
  Divider,
  Switch,
} from 'antd';
import {
  UploadOutlined,
  PlusOutlined,
  DeleteOutlined,
  ReloadOutlined,
  PlayCircleOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { SocialAccount, UploadTask } from '@shared/types';

const { Title } = Typography;
const { TextArea } = Input;

const UploadPage: React.FC = () => {
  const [form] = Form.useForm();
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [uploadHistory, setUploadHistory] = useState<UploadTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [_selectedVideo, setSelectedVideo] = useState<string>(''); // Used for tracking selected video (will be used later)
  const [autoDetectRatio, setAutoDetectRatio] = useState(true);

  useEffect(() => {
    loadAccounts();
    loadHistory();
  }, []);

  const loadAccounts = async () => {
    try {
      const data = await window.electron.social.getAccounts();
      setAccounts(data);
    } catch (error) {
      message.error('Failed to load social accounts');
    }
  };

  const loadHistory = async () => {
    try {
      const data = await window.electron.upload.getHistory();
      setUploadHistory(data);
    } catch (error) {
      message.error('Failed to load upload history');
    }
  };

  const handleSelectVideo = async () => {
    try {
      const videoPath = await window.electron.dialog.selectFile({
        filters: [{ name: 'Videos', extensions: ['mp4', 'mov', 'avi', 'mkv'] }],
      });

      if (videoPath) {
        setSelectedVideo(videoPath);
        form.setFieldsValue({ videoPath });
        message.success('Video selected');
      }
    } catch (error) {
      message.error('Failed to select video');
    }
  };

  const handleSelectWatermark = async () => {
    try {
      const watermarkPath = await window.electron.dialog.selectFile({
        filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg'] }],
      });

      if (watermarkPath) {
        form.setFieldsValue({ watermarkPath });
        message.success('Watermark selected');
      }
    } catch (error) {
      message.error('Failed to select watermark');
    }
  };

  const handleSelectFrame = async () => {
    try {
      const framePath = await window.electron.dialog.selectFile({
        filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg'] }],
      });

      if (framePath) {
        form.setFieldsValue({ framePath });
        message.success('Frame selected');
      }
    } catch (error) {
      message.error('Failed to select frame');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);

      const uploadData = {
        videoPath: values.videoPath,
        accountIds: values.accountIds,
        caption: values.caption,
        hashtags: values.hashtags?.split(' ').filter((h: string) => h.trim()),
        scheduledAt: values.scheduledAt?.toDate(),
        watermarkPath: values.watermarkPath,
        framePath: values.framePath,
      };

      await window.electron.upload.createTask(uploadData);
      message.success('Upload task created successfully');

      form.resetFields();
      setSelectedVideo('');
      await loadHistory();
    } catch (error) {
      message.error('Failed to create upload task');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = async (taskId: string) => {
    try {
      await window.electron.upload.retry(taskId);
      message.success('Retrying upload...');
      await loadHistory();
    } catch (error) {
      message.error('Failed to retry upload');
    }
  };

  const accountColumns: ColumnsType<SocialAccount> = [
    {
      title: 'Platform',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform) => (
        <Tag color={
          platform === 'tiktok' ? 'pink' :
          platform === 'youtube' ? 'red' :
          platform === 'facebook' ? 'blue' :
          platform === 'zalo' ? 'cyan' : 'purple'
        }>
          {platform.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: 'Display Name',
      dataIndex: 'displayName',
      key: 'displayName',
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive) => (
        <Tag color={isActive ? 'success' : 'default'}>
          {isActive ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Button
          type="link"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDeleteAccount(record.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  const historyColumns: ColumnsType<UploadTask> = [
    {
      title: 'Video',
      dataIndex: 'videoPath',
      key: 'videoPath',
      render: (path) => path.split('/').pop(),
    },
    {
      title: 'Caption',
      dataIndex: 'caption',
      key: 'caption',
      ellipsis: true,
    },
    {
      title: 'Accounts',
      dataIndex: 'accountIds',
      key: 'accountIds',
      render: (ids) => <Tag>{ids?.length || 0} accounts</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={
          status === 'completed' ? 'success' :
          status === 'failed' ? 'error' :
          status === 'processing' ? 'processing' :
          status === 'scheduled' ? 'warning' : 'default'
        }>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        record.status === 'failed' && (
          <Button
            type="link"
            icon={<ReloadOutlined />}
            onClick={() => handleRetry(record.id)}
          >
            Retry
          </Button>
        )
      ),
    },
  ];

  const handleDeleteAccount = async (id: string) => {
    try {
      await window.electron.social.deleteAccount(id);
      message.success('Account deleted');
      await loadAccounts();
    } catch (error) {
      message.error('Failed to delete account');
    }
  };

  return (
    <div className="tab-content">
      <Title level={3}>Upload Video to Social Platforms</Title>

      <Row gutter={[16, 16]}>
        {/* Upload Form */}
        <Col span={14}>
          <Card title="Upload Video" extra={<PlayCircleOutlined />}>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="Video File"
                name="videoPath"
                rules={[{ required: true, message: 'Please select a video' }]}
              >
                <Space.Compact style={{ width: '100%' }}>
                  <Input placeholder="Select video file..." disabled />
                  <Button icon={<UploadOutlined />} onClick={handleSelectVideo}>
                    Browse
                  </Button>
                </Space.Compact>
              </Form.Item>

              <Form.Item
                label="Select Accounts"
                name="accountIds"
                rules={[{ required: true, message: 'Please select at least one account' }]}
              >
                <Select
                  mode="multiple"
                  placeholder="Select social accounts..."
                  options={accounts.map((acc) => ({
                    label: `${acc.platform} - ${acc.displayName}`,
                    value: acc.id,
                  }))}
                />
              </Form.Item>

              <Form.Item label="Caption" name="caption">
                <TextArea rows={3} placeholder="Video caption..." />
              </Form.Item>

              <Form.Item label="Hashtags" name="hashtags">
                <Input placeholder="#hashtag1 #hashtag2 #hashtag3" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="Schedule Upload" name="scheduledAt">
                    <DatePicker showTime style={{ width: '100%' }} placeholder="Upload now" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Auto Detect Ratio" valuePropName="checked">
                    <Switch
                      checked={autoDetectRatio}
                      onChange={setAutoDetectRatio}
                      checkedChildren="ON"
                      unCheckedChildren="OFF"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Divider>Video Enhancement (Optional)</Divider>

              <Form.Item label="Watermark" name="watermarkPath">
                <Space.Compact style={{ width: '100%' }}>
                  <Input placeholder="Select watermark image..." disabled />
                  <Button icon={<UploadOutlined />} onClick={handleSelectWatermark}>
                    Browse
                  </Button>
                </Space.Compact>
              </Form.Item>

              <Form.Item label="Frame" name="framePath">
                <Space.Compact style={{ width: '100%' }}>
                  <Input placeholder="Select frame image..." disabled />
                  <Button icon={<UploadOutlined />} onClick={handleSelectFrame}>
                    Browse
                  </Button>
                </Space.Compact>
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                  Create Upload Task
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* Social Accounts */}
        <Col span={10}>
          <Card
            title="Social Accounts"
            extra={
              <Button type="primary" icon={<PlusOutlined />} size="small">
                Add Account
              </Button>
            }
          >
            <Table
              dataSource={accounts}
              columns={accountColumns}
              rowKey="id"
              size="small"
              pagination={false}
              scroll={{ y: 300 }}
            />
          </Card>
        </Col>

        {/* Upload History */}
        <Col span={24}>
          <Card
            title="Upload History"
            extra={
              <Button icon={<ReloadOutlined />} onClick={loadHistory}>
                Refresh
              </Button>
            }
          >
            <Table
              dataSource={uploadHistory}
              columns={historyColumns}
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UploadPage;
