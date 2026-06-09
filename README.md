# Vue.js 购物商城项目

这是一个使用 Vue.js 3 + Vite + Tailwind CSS 开发的现代化购物商城前端项目，配备完整的 CI/CD 自动化流程。

## 项目概述

本项目旨在展示现代前端开发技术，提供一个功能完整、界面美观的购物网站。包含商品浏览、详情展示、购物车管理、用户登录注册及订单结算等核心功能。

## 技术栈

- **前端框架**: Vue.js 3 (Composition API)
- **构建工具**: Vite (Rolldown)
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **样式框架**: Tailwind CSS
- **代码质量**: ESLint + Prettier
- **单元测试**: Vitest + Vue Test Utils
- **Git Hooks**: Husky + lint-staged
- **容器化**: Docker + Nginx
- **CI/CD**: GitHub Actions

## 功能特性

1.  **首页**: 展示热门商品和活动Banner。
2.  **商品列表**: 支持按价格排序、按分类筛选商品。
3.  **商品详情**: 展示商品详细信息，支持数量选择和加入购物车。
4.  **购物车**: 实时计算总价，支持数量调整和商品删除。
5.  **用户中心**: 提供登录和注册页面（模拟）。
6.  **订单结算**: 填写收货地址，选择支付方式，模拟支付成功流程。
7.  **响应式设计**: 完美适配 PC 和移动端设备。

## 目录结构

```
label-729-winter/
├── .github/
│   └── workflows/           # GitHub Actions 工作流
│       ├── ci.yml           # CI 流水线 (Lint + Test + Build)
│       ├── docker-build.yml # Docker 镜像构建推送
│       └── deploy.yml       # 部署到服务器
├── frontend/                # 前端项目源码
│   ├── src/
│   │   ├── components/      # 公共组件 (NavBar, Footer)
│   │   ├── store/           # Pinia 状态管理 (Cart, User)
│   │   ├── views/           # 页面视图 (Home, Product, Cart...)
│   │   ├── test/            # 测试配置
│   │   ├── router/          # 路由配置
│   │   ├── App.vue          # 根组件
│   │   └── main.js          # 入口文件
│   ├── .husky/              # Git Hooks
│   ├── eslint.config.js     # ESLint 配置
│   ├── .prettierrc          # Prettier 配置
│   ├── vite.config.js       # Vite + Vitest 配置
│   ├── index.html
│   └── package.json
├── scripts/                 # 部署脚本
│   ├── build.sh/ps1         # 构建镜像脚本
│   ├── start.sh/ps1         # 启动服务脚本
│   ├── stop.sh/ps1          # 停止服务脚本
│   └── health-check.sh/ps1  # 健康检查脚本
├── Dockerfile               # Docker 构建文件 (多阶段构建)
├── docker-compose.yml       # Docker Compose 配置
├── nginx.conf               # Nginx 配置
├── .env.example             # 环境变量模板
└── README.md                # 项目文档
```

## 快速开始

### 前置要求

- Node.js 20+
- Docker & Docker Compose

### 本地开发

```bash
cd frontend
npm install
npm run dev
```

访问 http://localhost:3000

### Docker 方式启动

**Windows (PowerShell):**
```powershell
.\scripts\build.ps1
.\scripts\start.ps1
```

**Linux/Mac:**
```bash
chmod +x scripts/*.sh
./scripts/build.sh
./scripts/start.sh
```

或直接使用 docker-compose：
```bash
docker-compose up -d --build
```

### 环境变量

复制 `.env.example` 为 `.env` 并根据需要修改：

```bash
cp .env.example .env
```

## 代码质量

### 代码检查

```bash
npm run lint          # 自动修复
npm run lint:check    # 仅检查
```

### 代码格式化

```bash
npm run format        # 自动格式化
npm run format:check  # 仅检查格式
```

### Git 提交钩子

项目使用 Husky + lint-staged，提交代码时会自动：
1. 对暂存的代码运行 ESLint 自动修复
2. 对暂存的代码运行 Prettier 格式化

首次安装后需要初始化 Husky：
```bash
npm run prepare
```

## 单元测试

### 运行测试

```bash
npm run test           # 运行所有测试
npm run test:watch     # 监听模式
npm run test:coverage  # 生成覆盖率报告
```

测试文件遵循 `*.spec.js` 命名规范，放在对应模块的 `__tests__` 目录下。

## CI/CD 流程

### 1. CI 流水线 (ci.yml)

触发条件：推送到 `main`/`develop`/`feature/*` 分支，或 Pull Request

执行步骤：
- 代码检查 (ESLint)
- 格式检查 (Prettier)
- 单元测试 + 覆盖率报告
- 构建验证
- 上传构建产物和覆盖率报告

### 2. Docker 镜像构建 (docker-build.yml)

触发条件：
- 推送 tag `v*` (如 v1.0.0)
- 推送到 `main` 分支
- 手动触发

自动构建 Docker 镜像并推送到 GitHub Container Registry (GHCR)。

### 3. 自动部署 (deploy.yml)

触发条件：
- 推送 tag `v*`
- 手动触发（可选 staging/production 环境）

通过 SSH 部署到目标服务器。

### 需要配置的 Secrets

在 GitHub 仓库 Settings → Secrets and variables → Actions 中添加：

| Secret 名称 | 说明 |
|------------|------|
| `SERVER_HOST` | 服务器地址 |
| `SERVER_USER` | SSH 用户名 |
| `SSH_PRIVATE_KEY` | SSH 私钥 |
| `SERVER_PORT` | SSH 端口（可选，默认 22） |
| `DEPLOY_PATH` | 部署路径（可选，默认 /opt/mall-frontend） |

## 发布流程

### 方式一：自动发布（推荐）

```bash
# 创建版本标签
git tag -a v1.0.0 -m "Release v1.0.0"

# 推送标签触发自动构建和部署
git push origin v1.0.0
```

### 方式二：手动发布

1. 本地构建镜像：`./scripts/build.sh`
2. 推送镜像到仓库
3. 服务器拉取镜像并重启

## 健康检查

服务启动后可通过 `/health` 端点检查健康状态：

```bash
# 或使用脚本
./scripts/health-check.sh
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | 代码检查并修复 |
| `npm run format` | 代码格式化 |
| `npm run test` | 运行单元测试 |
| `npm run test:coverage` | 生成测试覆盖率报告 |
| `docker-compose up -d` | 启动 Docker 服务 |
| `docker-compose down` | 停止 Docker 服务 |
| `docker-compose logs -f` | 查看实时日志 |

## 许可证

MIT License
