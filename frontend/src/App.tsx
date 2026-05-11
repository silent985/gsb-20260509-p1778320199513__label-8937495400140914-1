import React, { useState } from 'react';
import { Layout, Menu, Card, Button, Space, Typography, message } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useLogger } from '@/hooks/useLogger';
import { handleError } from '@/utils/errorHandler';
import './App.css';

const { Header, Sider, Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { logInfo, logError } = useLogger('App');

  const handleClick = (action: string) => {
    try {
      logInfo(`Button clicked: ${action}`);
      message.success(`执行操作: ${action}`);
    } catch (error) {
      const appError = handleError(error, 'handleClick');
      logError('操作失败', appError);
      message.error(appError.message);
    }
  };

  const triggerError = () => {
    try {
      throw new Error('这是一个测试错误');
    } catch (error) {
      const appError = handleError(error, 'triggerError');
      logError('触发错误', appError);
      message.error(`错误: ${appError.message}`);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">
          {!collapsed && (
            <Text className="logo-title" strong>
              Pure Frontend
            </Text>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <HomeOutlined />,
              label: '首页',
            },
            {
              key: '2',
              icon: <UserOutlined />,
              label: '用户管理',
            },
            {
              key: '3',
              icon: <SettingOutlined />,
              label: '设置',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: '#fff',
          }}
        >
          <Card>
            <Title level={2}>欢迎使用 Pure Frontend React App</Title>
            <Paragraph>
              这是一个使用 React + TypeScript + Ant Design + Hooks
              构建的纯前端项目。
            </Paragraph>

            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Card title="功能演示" size="small">
                <Space>
                  <Button
                    type="primary"
                    onClick={() => handleClick('成功操作')}
                  >
                    成功操作
                  </Button>
                  <Button onClick={() => handleClick('普通操作')}>
                    普通操作
                  </Button>
                  <Button danger onClick={triggerError}>
                    触发错误
                  </Button>
                </Space>
              </Card>

              <Card title="技术栈" size="small">
                <ul>
                  <li>React 18 + TypeScript</li>
                  <li>Ant Design 5.x</li>
                  <li>Vite 5.x</li>
                  <li>React Hooks</li>
                  <li>Docker + Nginx</li>
                </ul>
              </Card>

              <Card title="工程质量保障" size="small">
                <ul>
                  <li>✅ 统一的日志系统</li>
                  <li>✅ 错误边界处理</li>
                  <li>✅ TypeScript 严格模式</li>
                  <li>✅ ESLint + Prettier 代码规范</li>
                  <li>✅ 响应式布局</li>
                </ul>
              </Card>
            </Space>
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
