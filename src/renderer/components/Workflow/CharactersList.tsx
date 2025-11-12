import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Space, Table, Input, Spin, message } from 'antd';
import { ReloadOutlined, ClockCircleOutlined, CheckOutlined } from '@ant-design/icons';
import type { Character } from '@shared/types';

const { TextArea } = Input;

interface CharactersListProps {
  workflowId?: string;
}

const CharactersList: React.FC<CharactersListProps> = ({ workflowId }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(0); // 0 = off, seconds
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchCharacters = async () => {
    if (!workflowId) {
      setCharacters([]);
      return;
    }

    try {
      setLoading(true);
      const data = await window.electronAPI.getAllCharacters(workflowId);
      setCharacters(data || []);
      setLastUpdate(new Date());
    } catch (error) {
      message.error('Không thể tải danh sách nhân vật');
      console.error('Failed to fetch characters:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, [workflowId]);

  // Auto refresh
  useEffect(() => {
    if (autoRefresh > 0) {
      const interval = setInterval(() => {
        fetchCharacters();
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
      title="Characters (Nhân vật)"
      extra={
        <Space>
          {lastUpdate && (
            <span style={{ fontSize: 12, color: '#888' }}>
              <ClockCircleOutlined /> Cập nhật: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchCharacters}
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
          dataSource={characters}
          columns={columns}
          rowKey="id"
          pagination={false}
          locale={{ emptyText: 'Chưa có nhân vật nào' }}
        />
      </Spin>
    </Card>
  );
};

export default CharactersList;
