import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Input,
  Select,
  InputNumber,
  Button,
  Space,
  Switch,
  Dropdown,
  message,
} from 'antd';
import {
  DownOutlined,
  UpOutlined,
  PlusOutlined,
  FolderOutlined,
  FolderOpenOutlined,
  DeleteOutlined,
  SaveOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  CaretRightOutlined,
} from '@ant-design/icons';
import {
  VIDEO_STYLES,
  VIDEO_TYPES,
  VIDEO_RATIOS,
  VEO_MODELS,
  VIDEO_COUNTS,
  LANGUAGES,
  AI_MODELS,
} from '@shared/constants';
import type { WorkflowConfig } from '@shared/types';

interface WorkflowControlsProps {
  onWorkflowChange?: (workflow: WorkflowConfig | null) => void;
}

const WorkflowControls: React.FC<WorkflowControlsProps> = ({ onWorkflowChange }) => {
  const [form] = Form.useForm();
  const [workflows, setWorkflows] = useState<WorkflowConfig[]>([]);
  const [currentWorkflow, setCurrentWorkflow] = useState<WorkflowConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    fetchWorkflows();
    fetchProfiles();
  }, []);

  const fetchWorkflows = async () => {
    try {
      const data = await window.electronAPI.getAllWorkflows();
      setWorkflows(data || []);
      if (data && data.length > 0) {
        selectWorkflow(data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch workflows:', error);
    }
  };

  const fetchProfiles = async () => {
    try {
      const data = await window.electronAPI.getAllProfiles();
      setProfiles(data || []);
    } catch (error) {
      console.error('Failed to fetch profiles:', error);
    }
  };

  const selectWorkflow = (workflow: WorkflowConfig) => {
    setCurrentWorkflow(workflow);
    form.setFieldsValue(workflow);
    onWorkflowChange?.(workflow);
  };

  const handleNew = () => {
    const newWorkflow: Partial<WorkflowConfig> = {
      name: 'Untitled Workflow',
      content: '',
      aiModel: 'gemini',
      language: 'vi-VN',
      style: '3d_Pixar',
      duration: 8,
      type: 'Text to Video',
      ratio: '16:9',
      model: 'Veo 3.1 - Fast',
      count: 1,
      backgroundMusic: false,
      downloadFolder: '',
    };
    form.setFieldsValue(newWorkflow);
    setCurrentWorkflow(null);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      if (currentWorkflow) {
        // Update existing
        await window.electronAPI.updateWorkflow(currentWorkflow.id, values);
        message.success('Đã cập nhật workflow');
      } else {
        // Create new
        const newWorkflow = await window.electronAPI.createWorkflow(values);
        message.success('Đã tạo workflow mới');
        selectWorkflow(newWorkflow);
      }

      await fetchWorkflows();
    } catch (error) {
      message.error('Không thể lưu workflow');
      console.error('Failed to save workflow:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentWorkflow) return;

    try {
      await window.electronAPI.deleteWorkflow(currentWorkflow.id);
      message.success('Đã xóa workflow');
      await fetchWorkflows();
      handleNew();
    } catch (error) {
      message.error('Không thể xóa workflow');
      console.error('Failed to delete workflow:', error);
    }
  };

  const handleStart = async () => {
    if (!currentWorkflow) {
      message.warning('Vui lòng lưu workflow trước khi chạy');
      return;
    }

    try {
      await window.electronAPI.startWorkflow(currentWorkflow.id);
      message.success('Đã bắt đầu workflow');
    } catch (error) {
      message.error('Không thể bắt đầu workflow');
      console.error('Failed to start workflow:', error);
    }
  };

  const handleStop = async () => {
    if (!currentWorkflow) return;

    try {
      await window.electronAPI.stopWorkflow(currentWorkflow.id);
      message.success('Đã dừng workflow');
    } catch (error) {
      message.error('Không thể dừng workflow');
      console.error('Failed to stop workflow:', error);
    }
  };

  const handleSelectDownloadFolder = async () => {
    try {
      const folder = await window.electronAPI.selectFolder();
      if (folder) {
        form.setFieldValue('downloadFolder', folder);
      }
    } catch (error) {
      console.error('Failed to select folder:', error);
    }
  };

  const handleOpenDownloadFolder = async () => {
    const folder = form.getFieldValue('downloadFolder');
    if (folder) {
      await window.electronAPI.openFolder(folder);
    }
  };

  const workflowMenuItems = workflows.map((w) => ({
    key: w.id,
    label: w.name,
    onClick: () => selectWorkflow(w),
  }));

  return (
    <Card
      title={
        <Space>
          <span>Tên Workflow đang thực hiện:</span>
          <Dropdown menu={{ items: workflowMenuItems }} trigger={['click']}>
            <Button>
              {currentWorkflow?.name || 'Chọn workflow'} <DownOutlined />
            </Button>
          </Dropdown>
          <Button icon={<UpOutlined />} size="small" />
          <Button icon={<DownOutlined />} size="small" />
          <Button icon={<PlusOutlined />} type="primary" onClick={handleNew}>
            NEW
          </Button>
        </Space>
      }
      className="workflow-controls"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          aiModel: 'gemini',
          language: 'vi-VN',
          style: '3d_Pixar',
          duration: 8,
          type: 'Text to Video',
          ratio: '16:9',
          model: 'Veo 3.1 - Fast',
          count: 1,
          backgroundMusic: false,
        }}
      >
        <Form.Item
          label="Content/Idea"
          name="content"
          rules={[{ required: true, message: 'Vui lòng nhập ý tưởng video' }]}
        >
          <Input.TextArea rows={3} placeholder="Nhập prompt/ý tưởng video..." />
        </Form.Item>

        <Space style={{ width: '100%' }} size="large">
          <Form.Item label="AI Model" name="aiModel" style={{ width: 150 }}>
            <Select options={[...AI_MODELS]} />
          </Form.Item>

          <Form.Item label="Lang" name="language" style={{ width: 150 }}>
            <Select options={[...LANGUAGES]} />
          </Form.Item>

          <Form.Item label="Styles" name="style" style={{ width: 200 }}>
            <Select options={[...VIDEO_STYLES]} showSearch />
          </Form.Item>

          <Form.Item label="Duration (s)" name="duration" style={{ width: 120 }}>
            <InputNumber min={1} max={60} />
          </Form.Item>
        </Space>

        <Space style={{ width: '100%' }} size="large">
          <Form.Item label="VEO Profile" name="veoProfile" style={{ width: 200 }}>
            <Select
              placeholder="Chọn profile"
              options={profiles.map((p) => ({ label: p.name, value: p.id }))}
            />
          </Form.Item>

          <Form.Item label="Type" name="type" style={{ width: 180 }}>
            <Select options={[...VIDEO_TYPES]} />
          </Form.Item>

          <Form.Item label="Ratio" name="ratio" style={{ width: 150 }}>
            <Select options={[...VIDEO_RATIOS]} />
          </Form.Item>

          <Form.Item label="Model" name="model" style={{ width: 180 }}>
            <Select options={[...VEO_MODELS]} />
          </Form.Item>

          <Form.Item label="Count" name="count" style={{ width: 100 }}>
            <Select options={VIDEO_COUNTS.map((c) => ({ label: c, value: c }))} />
          </Form.Item>
        </Space>

        <Space style={{ width: '100%' }} size="large" align="start">
          <Form.Item label="Download Folder" name="downloadFolder" style={{ width: 400 }}>
            <Input
              readOnly
              placeholder="Chọn thư mục lưu video"
              addonAfter={
                <Space size={0}>
                  <Button
                    type="text"
                    size="small"
                    icon={<FolderOutlined />}
                    onClick={handleSelectDownloadFolder}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<FolderOpenOutlined />}
                    onClick={handleOpenDownloadFolder}
                  />
                </Space>
              }
            />
          </Form.Item>

          <Form.Item label="Project Link" name="projectLink" style={{ width: 300 }}>
            <Input placeholder="Auto generate" readOnly />
          </Form.Item>
        </Space>

        <Space style={{ width: '100%' }} size="large">
          <Form.Item label="Link ChatGPT huấn luyện" name="chatGPTTrainingLink" style={{ width: 400 }}>
            <Input placeholder="Nhập URL training prompt" />
          </Form.Item>

          <Form.Item label="Background Music" name="backgroundMusic" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Space>

        <Space style={{ marginTop: 16 }}>
          <Button
            icon={<DeleteOutlined />}
            onClick={handleDelete}
            disabled={!currentWorkflow}
            danger
          >
            Delete
          </Button>
          <Button
            icon={<SaveOutlined />}
            type="primary"
            onClick={handleSave}
            loading={loading}
          >
            Save
          </Button>
          <Button icon={<CaretRightOutlined />}>Play All</Button>
          <Button icon={<PauseCircleOutlined />} onClick={handleStop}>
            STOP
          </Button>
          <Button
            icon={<PlayCircleOutlined />}
            type="primary"
            onClick={handleStart}
            disabled={!currentWorkflow}
          >
            START
          </Button>
        </Space>
      </Form>
    </Card>
  );
};

export default WorkflowControls;
