import React from 'react';
import { Typography, Card, Row, Col, Space, Button } from 'antd';
import { GlobalOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const AboutPage: React.FC = () => {
  return (
    <div className="tab-content">
      <Row gutter={[16, 16]} justify="center">
        <Col xs={24} md={16} lg={12}>
          <Card
            style={{ textAlign: 'center' }}
            bordered={false}
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              {/* Logo */}
              <div style={{ fontSize: 64, color: '#1890ff' }}>
                🎬
              </div>

              {/* App Name */}
              <Title level={2} style={{ margin: 0 }}>
                AUTOVEO3 - HST
              </Title>

              {/* Build Type */}
              <Text strong style={{ fontSize: 16, color: '#52c41a' }}>
                Bản Unlimited - Nội bộ
              </Text>

              {/* Version */}
              <Text type="secondary">
                Phiên bản: 0.1.0
              </Text>

              {/* Description */}
              <Paragraph style={{ marginTop: 16 }}>
                Phần mềm tự động tạo video từ VEO3 và upload đa nền tảng
              </Paragraph>

              {/* Company Info */}
              <Card
                style={{ background: '#f5f5f5', textAlign: 'left' }}
                bordered={false}
              >
                <Space direction="vertical" size="middle">
                  <div>
                    <GlobalOutlined style={{ marginRight: 8 }} />
                    <Text strong>Website: </Text>
                    <a
                      href="https://hasontech.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      hasontech.com
                    </a>
                  </div>

                  <div>
                    <PhoneOutlined style={{ marginRight: 8 }} />
                    <Text strong>Hotline: </Text>
                    <Text>[Đang cập nhật]</Text>
                  </div>

                  <div>
                    <MailOutlined style={{ marginRight: 8 }} />
                    <Text strong>Email: </Text>
                    <a href="mailto:contact@hasontech.com">
                      contact@hasontech.com
                    </a>
                  </div>
                </Space>
              </Card>

              {/* Copyright */}
              <Text type="secondary" style={{ fontSize: 12 }}>
                © 2025 Hason Technology. All rights reserved.
              </Text>

              {/* Action Buttons */}
              <Space>
                <Button
                  type="primary"
                  href="https://hasontech.com"
                  target="_blank"
                >
                  Truy cập Website
                </Button>
                <Button
                  onClick={() => {
                    // TODO: Open help documentation
                  }}
                >
                  Xem Hướng dẫn
                </Button>
              </Space>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AboutPage;
