# Zhen 产品介绍页

基于 Nuxt 3 和 Vue 3 的响应式产品介绍页，介绍 [Zhenvia](https://zhenvia.com) 与 [Zheninvest](https://zheninvest.com)，并提供前往两个网站的入口。

## 本地开发

安装 Node.js 和 npm，然后在项目目录执行：

```bash
npm install
npm run dev
```

在浏览器中打开终端显示的本地地址，默认通常为 `http://localhost:3000`。

## 构建与预览

生成用于 Nuxt 服务端部署的生产构建，并在本地预览：

```bash
npm run build
npm run preview
```

生成静态站点：

```bash
npm run generate
```

静态文件位于 `.output/public`，可部署到支持静态网站托管的平台。

## GitHub Pages

GitHub Pages 不运行 Nuxt 服务端，因此应使用 `npm run generate` 生成静态文件，再通过 GitHub Actions 发布 `.output/public`。当前项目尚未配置自动部署工作流。

如果部署到 `https://<用户名>.github.io/<仓库名>/`，需要在 `nuxt.config.ts` 的 `app` 中设置 `baseURL: '/<仓库名>/'`；如果部署到用户根站点或自定义域名，通常使用默认的 `/`。仓库名称变化时也要相应更新该路径。

## 项目结构

```text
├── app.vue                 # 页面内容
├── assets/css/main.css     # 页面样式与响应式布局
├── nuxt.config.ts          # Nuxt 和页面元信息配置
└── package.json            # 项目依赖与 npm 命令
```
