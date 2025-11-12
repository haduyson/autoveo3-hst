import React, { useState } from 'react';
import { Layout, Tabs } from 'antd';
import {
  PlayCircleOutlined,
  SettingOutlined,
  CloudUploadOutlined,
  QuestionCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import WorkflowPage from '../../pages/WorkflowPage';
import SettingsPage from '../../pages/SettingsPage';
import UploadPage from '../../pages/UploadPage';
import GuidePage from '../../pages/GuidePage';
import AboutPage from '../../pages/AboutPage';

const { Header, Content } = Layout;

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState('workflow');

  const tabs = [
    {
      key: 'workflow',
      label: (
        <span>
          <PlayCircleOutlined />
          Workflow
        </span>
      ),
      children: <WorkflowPage />,
    },
    {
      key: 'settings',
      label: (
        <span>
          <SettingOutlined />
          Settings
        </span>
      ),
      children: <SettingsPage />,
    },
    {
      key: 'upload',
      label: (
        <span>
          <CloudUploadOutlined />
          Upload Video
        </span>
      ),
      children: <UploadPage />,
    },
    {
      key: 'guide',
      label: (
        <span>
          <QuestionCircleOutlined />
          Hướng dẫn sử dụng
        </span>
      ),
      children: <GuidePage />,
    },
    {
      key: 'about',
      label: (
        <span>
          <InfoCircleOutlined />
          Thông tin
        </span>
      ),
      children: <AboutPage />,
    },
  ];

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="app-logo">
          <PlayCircleOutlined style={{ fontSize: 28 }} />
          <h1>AUTOVEO3 - HST</h1>
        </div>
        <div style={{ color: 'white', fontSize: 12 }}>
          Bản Unlimited - Nội bộ | v0.1.0
        </div>
      </Header>
      <Content className="app-content">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabs}
          tabPosition="top"
          size="large"
          style={{ height: '100%' }}
        />
      </Content>
    </Layout>
  );
};

export default MainLayout;
