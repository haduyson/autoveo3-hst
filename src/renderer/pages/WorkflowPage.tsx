import React, { useState } from 'react';
import { Row, Col, Space } from 'antd';
import WorkflowControls from '../components/Workflow/WorkflowControls';
import CharactersList from '../components/Workflow/CharactersList';
import ScenesList from '../components/Workflow/ScenesList';
import PromptsList from '../components/Workflow/PromptsList';
import VideosList from '../components/Workflow/VideosList';
import LogsViewer from '../components/Workflow/LogsViewer';
import type { WorkflowConfig } from '@shared/types';

const WorkflowPage: React.FC = () => {
  const [currentWorkflow, setCurrentWorkflow] = useState<WorkflowConfig | null>(null);

  return (
    <div className="tab-content">
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Workflow Controls */}
        <WorkflowControls onWorkflowChange={setCurrentWorkflow} />

        {/* Characters and Scenes */}
        <Row gutter={16}>
          <Col span={12}>
            <CharactersList workflowId={currentWorkflow?.id} />
          </Col>
          <Col span={12}>
            <ScenesList workflowId={currentWorkflow?.id} />
          </Col>
        </Row>

        {/* Prompts */}
        <PromptsList workflowId={currentWorkflow?.id} />

        {/* Videos */}
        <VideosList workflowId={currentWorkflow?.id} />

        {/* Logs */}
        <LogsViewer workflowId={currentWorkflow?.id} />
      </Space>
    </div>
  );
};

export default WorkflowPage;
