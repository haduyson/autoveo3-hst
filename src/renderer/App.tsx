import React from 'react';
import { ConfigProvider, Layout, theme } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { BrowserRouter } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import './App.css';

const App: React.FC = () => {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
          fontSize: 14,
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <BrowserRouter>
        <Layout style={{ height: '100vh', overflow: 'hidden' }}>
          <MainLayout />
        </Layout>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
