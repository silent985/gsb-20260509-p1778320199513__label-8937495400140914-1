# Pure Frontend React + TypeScript + Ant Design 项目

这是一个使用 React + TypeScript + Ant Design + Hooks 构建的纯前端项目，采用 Docker 容器化部署。

## 技术栈

- **React**: ^18.2.0
- **TypeScript**: ^5.0.0
- **Ant Design**: ^5.12.0
- **Vite**: ^5.0.0
- **React Router**: ^6.20.0

## 项目结构

```
pure_frontend-react-ts-ant-/
├── README.md              # 项目说明文档
├── docker-compose.yml     # Docker Compose 编排文件
├── .gitignore            # Git 忽略文件
└── frontend/              # 前端代码目录
    ├── Dockerfile         # Docker 镜像构建文件
    ├── nginx.conf         # Nginx 配置文件
    ├── package.json       # 项目依赖配置
    ├── tsconfig.json      # TypeScript 配置
    ├── vite.config.ts     # Vite 构建配置
    ├── .eslintrc.json     # ESLint 代码规范
    ├── .prettierrc        # Prettier 代码格式化
    ├── index.html         # HTML 入口文件
    ├── public/            # 静态资源目录
    └── src/               # 源代码目录
        ├── main.tsx       # 应用入口
        ├── App.tsx        # 根组件
        ├── components/    # 组件目录
        ├── hooks/         # 自定义 Hooks
        ├── utils/         # 工具函数
        ├── types/         # TypeScript 类型定义
        └── styles/        # 样式文件
```

## 快速开始

### 使用 Docker Compose（推荐）

```bash
# 构建并启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 访问应用
http://localhost:3000
```

### 本地开发

```bash
# 进入 frontend 目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 类型检查（独立运行，快速定位类型错误）
npm run typecheck

# 构建生产版本（自动先执行类型检查，通过后再打包；类型检查失败则不生成构建产物）
npm run build

# 预览生产构建
npm run preview
```

## 功能特性

- ✅ **日志系统**: 统一的日志工具，支持不同日志级别
- ✅ **错误处理**: ErrorBoundary + try-catch + 统一错误处理函数
- ✅ **UI/UX**: 响应式布局、加载状态、错误提示、Ant Design 主题定制
- ✅ **代码规范**: ESLint + Prettier + TypeScript 严格模式
- ✅ **类型安全**: 完整的 TypeScript 类型定义

## Docker 配置

- **端口映射**: 3000:80（前端服务）
- **构建方式**: 多阶段构建，优化镜像大小
- **Nginx**: 配置 SPA 路由支持、Gzip 压缩、静态资源缓存

## 开发规范

- 使用 TypeScript 严格模式
- 遵循 ESLint 和 Prettier 代码规范
- 使用 React Hooks 进行状态管理
- 组件化开发，提高代码复用性
- 统一的错误处理和日志记录

## 许可证

MIT
