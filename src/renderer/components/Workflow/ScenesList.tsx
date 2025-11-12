import React, { useState, useEffect } from 'react';
import { Card, Button, Space, Table, Input, Spin, message } from 'antd';
import { ReloadOutlined, ClockCircleOutlined } from '@ant-design/icons';
import type { Scene } from '@shared/types';

const { TextArea } = Input;

interface ScenesListProps {
  workflowId?: string;
}

const ScenesList: React.FC<ScenesListProps> = ({ workflowId }) => {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchScenes = async () => {
    if (!workflowId) {
      setScenes([]);
      return;
    }

    try {
      setLoading(true);
      const data = await window.electronAPI.getAllScenes(workflowId);
      setScenes(data || []);
      setLastUpdate(new Date());
    } catch (error) {
      message.error('Không thể tải danh sách cảnh');
      console.error('Failed to fetch scenes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScenes();
  }, [workflowId]);

  useEffect(() => {
    if (autoRefresh > 0) {
      const interval = setInterval(() => {
        fetchScenes();
      }, autoRefresh * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, workflowId]);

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
      title="Scene List (Danh sách cảnh)"
      extra={
        <Space>
          {lastUpdate && (
            <span style={{ fontSize: 12, color: '#888' }}>
              <ClockCircleOutlined /> Cập nhật: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchScenes}
            loading={loading}
          >
            Refresh
          </Button>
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
          dataSource={scenes}
          columns={columns}
          rowKey="id"
          pagination={false}
          locale={{ emptyText: 'Chưa có cảnh nào' }}
        />
      </Spin>
    </Card>
  );
};

export default ScenesList;
