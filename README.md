# 数问通部署指南

本文档介绍如何在本地与生产环境中使用 **npm**（无 Docker 依赖）部署本项目。

## 环境要求

- Node.js ≥ 18.17（推荐使用 LTS 版本）
- npm ≥ 9（随 Node.js 安装包提供）
- 可用的 80 或 3000 端口；若 80 端口被系统保留，可通过环境变量 `PORT` 覆盖

> 提示：项目使用 Next.js 14 App Router 与 Tailwind CSS，代码位于 `src/` 目录，无额外数据库或后端依赖。

## 本地开发

1. **安装依赖**
   ```bash
   npm install
   ```
2. **启动开发服务器**（默认为 80 端口，可使用 `PORT=3000` 覆盖）
   ```bash
   npm run dev
   # 或指定端口
   PORT=3000 npm run dev
   ```
3. 浏览器访问 `http://localhost:80` 或自定义端口。

## 生产部署流程（npm）

1. **准备服务器**：安装 Node.js ≥ 18.17 和 npm，创建部署目录（例如 `/var/www/shuwentong`）。
2. **同步代码**：通过 Git、CI/CD 或手动复制将代码上传到服务器。
3. **安装依赖（只保留生产依赖）**
   ```bash
   npm ci --omit=dev
   ```
4. **构建产物**
   ```bash
   npm run build
   ```
5. **启动生产服务**（默认 80 端口，可通过 `PORT` 自定义）
   ```bash
   NODE_ENV=production npm run start
   # 例如绑定 3000 端口
   PORT=3000 NODE_ENV=production npm run start
   ```
6. **进程守护（可选）**：使用 `pm2`, `systemd` 等守护进程持续运行，例如：
   ```bash
   pm2 start "PORT=3000 npm run start" --name shuwentong
   pm2 save
   ```
7. **反向代理（可选）**：在 Nginx/Caddy 中将域名流量转发至应用监听端口并配置 HTTPS。

## 常见问题

- **80 端口需要 root 权限**：建议改用 `PORT=3000` 并通过反向代理暴露 80/443。
- **依赖未安装完整**：生产环境请优先使用 `npm ci`，它会严格依据 `package-lock.json`。（若缺少 lock 文件，可先在本地运行 `npm install` 生成后提交。）
- **首启缓慢**：首次构建会生成 `.next` 目录，后续只需在代码或依赖更新后重新运行 `npm run build`。
- **环境变量**：当前版本未使用，但若新增 `process.env.*` 变量，请在部署服务器上通过 shell 环境或 `.env` 提前配置。

## 快速检查清单

- [ ] Node.js / npm 版本符合要求
- [ ] `npm ci && npm run build` 成功
- [ ] 运行 `PORT=<期望端口> npm run start` 正常响应
- [ ] （可选）反向代理与 HTTPS 配置完成

完成以上步骤后，即可通过浏览器访问部署好的数问通应用。
