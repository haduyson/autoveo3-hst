import React, { useState, useEffect } from 'react';
import { Card, Button, Space, Table, Input, Spin, message, Upload } from 'antd';
import { ReloadOutlined, ClockCircleOutlined, UploadOutlined } from '@ant-design/icons';
import type { Prompt } from '@shared/types';

const { TextArea } = Input;

interface PromptsListProps {
  workflowId?: string;
}

const PromptsList: React.FC<PromptsListProps> = ({ workflowId }) => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchPrompts = async () => {
    if (!workflowId) {
      setPrompts([]);
      return;
    }

    try {
      setLoading(true);
      const data = await window.electronAPI.getAllPrompts(workflowId);
      setPrompts(data || []);
      setLastUpdate(new Date());
    } catch (error) {
      message.error('Không thể tải danh sách prompts');
      console.error('Failed to fetch prompts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, [workflowId]);

  useEffect(() => {
    if (autoRefresh > 0) {
      const interval = setInterval(() => {
        fetchPrompts();
      }, autoRefresh * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, workflowId]);

  const handleUploadPrompts = async (file: File) => {
    try {
      const text = await file.text();
      const lines = text.split('\n').filter((line) => line.trim());
      
      message.success(`Đã import ${lines.length} prompts từ file`);
      // TODO: Call API to save prompts
      fetchPrompts();
      return false; // Prevent default upload
    } catch (error) {
      message.error('Không thể đọc file prompts');
      console.error('Failed to upload prompts:', error);
      return false;
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      ellipsis: true,
    },
    {
      title: 'Detailed Description',
      dataIndex: 'detailedDescription',
      key: 'detailedDescription',
      render: (text: string) => (
        <TextArea
          value={text}
          readOnly
          autoSize={{ minRows: 3, maxRows: 5 }}
          style={{ border: 'none', background: 'transparent' }}
        />
      ),
    },
  ];

  return (
    <Card
      title="Prompts"
      extra={
        <Space>
          {lastUpdate && (
            <span style={{ fontSize: 12, color: '#888' }}>
              <ClockCircleOutlined /> Cập nhật: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchPrompts}
            loading={loading}
          >
            Refresh
          </Button>
          <Upload
            accept=".txt"
            showUploadList={false}
            beforeUpload={handleUploadPrompts}
          >
            <Button icon={<UploadOutlined />}>Upload Prompts File</Button>
          </Upload>
          <Button
            type={autoRefresh > 0 ? 'primary' : 'default'}
            onClick={() => {
              const newValue = autoRefresh === 0 ? 10 : 0;
              setAutoRefresh(newValue);
              message.success(
                newValue > 0
                  ? `Auto refresh: ${newValue}s`
                  : 'Auto refresh: Tắt'
              );
            }}
          >
            Auto update ({autoRefresh > 0 ? `${autoRefresh}s` : 'Off'})
          </Button>
          <Button type="primary">Apply</Button>
        </Space>
      }
      className="data-table"
    >
      <Spin spinning={loading}>
        <Table
          dataSource={prompts}
          columns={columns}
          rowKey="id"
          pagination={false}
          locale={{ emptyText: 'Chưa có prompts nào. Hãy upload file hoặc tạo mới.' }}
        />
      </Spin>
    </Card>
  );
};

export default PromptsList;
