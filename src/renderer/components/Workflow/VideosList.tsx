import React, { useState, useEffect } from 'react';
import { Card, Button, Space, Table, Tag, Spin, message } from 'antd';
import {
  ReloadOutlined,
  ClockCircleOutlined,
  MergeCellsOutlined,
  FolderOpenOutlined,
} from '@ant-design/icons';
import type { VideoResult, VideoStatus } from '@shared/types';

interface VideosListProps {
  workflowId?: string;
}

const VideosList: React.FC<VideosListProps> = ({ workflowId }) => {
  const [videos, setVideos] = useState<VideoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [merging, setMerging] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchVideos = async () => {
    if (!workflowId) {
      setVideos([]);
      return;
    }

    try {
      setLoading(true);
      const data = await window.electronAPI.getAllVideos(workflowId);
      setVideos(data || []);
      setLastUpdate(new Date());
    } catch (error) {
      message.error('Không thể tải danh sách video');
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [workflowId]);

  useEffect(() => {
    if (autoRefresh > 0) {
      const interval = setInterval(() => {
        fetchVideos();
      }, autoRefresh * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, workflowId]);

  const handleMergeVideos = async () => {
    if (!workflowId) return;

    try {
      setMerging(true);
      const mergedPath = await window.electronAPI.mergeVideos(workflowId);
      message.success(`Đã ghép video thành công: ${mergedPath}`);
    } catch (error) {
      message.error('Không thể ghép video');
      console.error('Failed to merge videos:', error);
    } finally {
      setMerging(false);
    }
  };

  const handleOpenMergedVideo = async () => {
    if (!workflowId) return;

    try {
      await window.electronAPI.openMergedVideo(workflowId);
    } catch (error) {
      message.error('Không thể mở video đã ghép');
      console.error('Failed to open merged video:', error);
    }
  };

  const getStatusTag = (status: VideoStatus) => {
    const statusConfig = {
      pending: { color: 'default', text: 'Pending' },
      processing: { color: 'processing', text: 'Processing' },
      active: { color: 'blue', text: 'Active' },
      completed: { color: 'success', text: 'Completed' },
      failed: { color: 'error', text: 'Failed' },
      downloading: { color: 'warning', text: 'Downloading' },
      downloaded: { color: 'success', text: 'Downloaded' },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const columns = [
    {
      title: 'VIDEO',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (_: any, _record: VideoResult, index: number) => index + 1,
    },
    {
      title: '#',
      dataIndex: 'id',
      key: 'videoId',
      width: 100,
      ellipsis: true,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: VideoStatus) => getStatusTag(status),
    },
    {
      title: 'Prompt',
      dataIndex: 'promptText',
      key: 'promptText',
      ellipsis: true,
    },
    {
      title: 'Result',
      dataIndex: 'results',
      key: 'results',
      width: 200,
      render: (results: string[]) => (
        <div style={{ maxHeight: 100, overflow: 'auto' }}>
          {results && results.length > 0 ? (
            results.map((result, idx) => (
              <div key={idx} style={{ fontSize: 12 }}>
                {idx + 1}. {result}
              </div>
            ))
          ) : (
            <span style={{ color: '#888' }}>Chưa có kết quả</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <Card
      title="Video Created by VEO3"
      extra={
        <Space>
          {lastUpdate && (
            <span style={{ fontSize: 12, color: '#888' }}>
              <ClockCircleOutlined /> Cập nhật: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchVideos}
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
          <Button
            icon={<MergeCellsOutlined />}
            onClick={handleMergeVideos}
            loading={merging}
            disabled={videos.length === 0}
          >
            Merge Video
          </Button>
          <Button
            icon={<FolderOpenOutlined />}
            onClick={handleOpenMergedVideo}
            type="primary"
          >
            Open The Merged Video
          </Button>
        </Space>
      }
      className="data-table"
    >
      <Spin spinning={loading}>
        <Table
          dataSource={videos}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: 'Chưa có video nào được tạo' }}
        />
      </Spin>
    </Card>
  );
};

export default VideosList;
