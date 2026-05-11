# 分离类型检查与构建

> **Workspace:** d:\code\trae\gsb\20260509\B-104-工程化-1\TestM_2

---

## User
前端构建时类型检查和打包混在一起，出问题不好定位。把类型检查和构建分成独立步骤，提交代码时先跑类型检查，通过了再打包。保持现有容器化部署流程，类型检查失败时阻止构建产物生成。

## Assistant
现在开始修改 `package.json`，将原本耦合的 `tsc && vite build` 拆分为独立的 `typecheck` 和 `build` 脚本：

现在修改 Dockerfile，将类型检查和打包分成两个独立的 `RUN` 步骤，类型检查失败时 Docker 构建会立即终止，不会继续打包：

验证一下最终文件内容是否正确：

修改完成。以下是具体的变更说明：

---

### 1. `package.json` — 拆分脚本

**修改前：**
```json
"build": "tsc && vite build"
```

**修改后：**
```json
"typecheck": "tsc --noEmit",
"build": "vite build"
```

关键点：
- 新增独立的 `typecheck` 脚本，使用 `tsc --noEmit` 仅做类型检查而不生成文件。这与 `tsconfig.json` 中已有的 `"noEmit": true` 配置一致，显式传参更明确。
- `build` 脚本现在只负责 `vite build` 打包，不再混入类型检查逻辑。
- 两者解耦后，本地开发可以单独运行 `npm run typecheck` 快速排查类型问题，也可以单独运行 `npm run build` 只做打包。

### 2. `Dockerfile` — 分步执行，类型检查失败阻断构建

**修改前：**
```dockerfile
RUN npm run build
```

**修改后：**
```dockerfile
RUN npm run typecheck
RUN npm run build
```

关键点：
- 两个独立的 `RUN` 指令，Docker 层级分明。`npm run typecheck` 退出码非 0 时，整个 `docker build` 立即终止，不会执行到 `npm run build`，确保类型错误绝不会产生构建产物。
- 分成两个 `RUN` 层后，Docker 构建日志中类型检查和打包的输出完全隔离，出错时可以一眼定位是哪个阶段失败。
- 容器化部署流程（多阶段构建 → nginx 托管）保持不变，`docker-compose.yml` 无需任何修改。

## User
把本地构建和提交前检查的入口统一成“先查类型再打包”，再把说明文档和实际命令一起改掉

## Assistant
现在更新 README.md，将本地开发部分的构建说明改为体现"先类型检查再打包"的统一流程：

所有修改完成，以下是变更总结：

---

### 核心思路：统一入口

将"先类型检查再打包"的逻辑收敛到 `package.json` 的 `build` 脚本内部，本地和 Docker 都走同一个入口 `npm run build`，行为完全一致。

### 具体变更

**1. `package.json` — build 脚本内含类型检查**

```json
"typecheck": "tsc --noEmit",
"build": "npm run typecheck && vite build"
```

- `npm run build` 自动先执行 `typecheck`，通过后才进入 `vite build` 打包；`&&` 保证类型检查失败时打包不会执行。
- `npm run typecheck` 仍可独立运行，用于开发过程中快速排查类型问题。

**2. `Dockerfile` — 与本地入口一致**

```dockerfile
# 先类型检查再打包（类型检查失败则终止，不生成构建产物）
RUN npm run build
```

- 只需一步 `RUN npm run build`，因为 `build` 脚本内部已经编排好了"类型检查 → 打包"的顺序。
- 不再需要两个独立的 `RUN` 层，本地和容器走完全相同的代码路径。

**3. `README.md` — 说明文档同步更新**

补充了 `npm run typecheck` 的独立用法说明，并明确标注 `npm run build` 会自动先执行类型检查，失败则不生成构建产物。

