import React, { useState, useEffect } from 'react';
import { Card, Button, List, Tag } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import type { LogEntry } from '@shared/types';

interface LogsViewerProps {
  workflowId?: string; // Will be used later for filtering
}

const LogsViewer: React.FC<LogsViewerProps> = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const fetchLogs = async () => {
    try {
      const data = await window.electronAPI.getAllLogs();
      setLogs(data || []);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  useEffect(() => {
    fetchLogs();

    // Listen to real-time log updates
    window.electronAPI.onLogUpdate((log: LogEntry) => {
      setLogs((prev) => [log, ...prev].slice(0, 1000)); // Keep last 1000 logs
    });
  }, []);

  const handleClearLogs = async () => {
    try {
      await window.electronAPI.clearLogs();
      setLogs([]);
    } catch (error) {
      console.error('Failed to clear logs:', error);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      default:
        return 'default';
    }
  };

  const formatTimestamp = (date: Date) => {
    const d = new Date(date);
    return d.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <Card
      title="Logs (Nhật ký hoạt động)"
      extra={
        <Button
          icon={<DeleteOutlined />}
          onClick={handleClearLogs}
          danger
        >
          Clear Logs
        </Button>
      }
      bodyStyle={{ padding: 0 }}
    >
      <div style={{ maxHeight: 400, overflow: 'auto' }}>
        <List
          dataSource={logs}
          locale={{ emptyText: 'Chưa có logs nào' }}
          renderItem={(log) => (
            <List.Item
              style={{
                padding: '8px 16px',
                borderBottom: '1px solid #f0f0f0',
              }}
            >
              <div style={{ width: '100%', fontFamily: 'monospace', fontSize: 13 }}>
                <span style={{ color: '#888', marginRight: 8 }}>
                  {formatTimestamp(log.timestamp)}:
                </span>
                <Tag color={getLevelColor(log.level)} style={{ marginRight: 8 }}>
                  {log.level.toUpperCase()}
                </Tag>
                <span>{log.message}</span>
              </div>
            </List.Item>
          )}
        />
      </div>
    </Card>
  );
};

export default LogsViewer;
