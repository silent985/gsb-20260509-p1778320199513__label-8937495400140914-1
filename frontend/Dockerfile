# 构建阶段（包含类型检查和构建）
FROM node:18-alpine AS builder

WORKDIR /app

# 配置 npm 镜像源（可选，加速国内下载，失败不影响构建）
RUN npm config set registry https://registry.npmmirror.com/ || true

# 先复制 package.json（优化 Docker 缓存层）
COPY package*.json ./

# 安装所有依赖（包括 devDependencies，类型检查和构建都需要）
RUN npm install --legacy-peer-deps

# 复制源代码
COPY . .

# 第一步：执行类型检查（失败则阻止后续构建，不会生成 dist）
RUN echo "=== 开始类型检查 ===" && \
    npm run type-check && \
    echo "✅ 类型检查通过" || \
    (echo "❌ 类型检查失败，构建已终止" && exit 1)

# 第二步：只有类型检查通过后才执行构建
RUN echo "=== 开始构建 ===" && \
    npm run build && \
    echo "✅ 构建完成"

# 生产阶段
FROM nginx:alpine

# 复制 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 复制构建产物（只有类型检查和构建都成功后才会有 dist 目录）
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
