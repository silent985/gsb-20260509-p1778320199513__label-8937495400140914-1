# 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

# 配置 npm 镜像源（可选，加速国内下载，失败不影响构建）
RUN npm config set registry https://registry.npmmirror.com/ || true

# 先复制 package.json（优化 Docker 缓存层）
# 这样只有当依赖变化时才重新安装，源代码变化时复用已安装的依赖
COPY package*.json ./

# 安装所有依赖（包括 devDependencies，构建时需要 TypeScript、Vite 等）
# 使用 --legacy-peer-deps 以兼容某些包的 peer dependency 冲突
RUN npm install --legacy-peer-deps

# 复制源代码（放在依赖安装之后，利用 Docker 缓存）
COPY . .

# 先类型检查再打包（类型检查失败则终止，不生成构建产物）
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
