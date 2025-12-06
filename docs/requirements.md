# 网站页面需求与迭代记录

本文档用于存档本次排查与迭代过程，并形成后续开发与验收的页面需求说明。

## 过程总结
- 目标：修复因 `favicon.ico` 与 `.next/trace` 相关问题导致的构建与预览异常，恢复开发流并统一站点风格。
- 关键问题与修复：
  - `.next/trace` 被锁定：停止服务后清理 `.next`，确认 `trace` 为文件，成功删除并重建。
  - `favicon.ico` 导致构建错误与浏览器图标异常：删除异常的 `favicon.ico`，改用 `app/favicon.svg`；在 `app/layout.tsx` 的 `metadata` 中声明 `icons`（`icon`/`shortcut`/`apple` 指向 `/favicon.svg`）。
  - 服务验证：`npm run dev` 启动成功，`http://localhost:3000/` 预览正常，无 favicon 报错。
- 当前状态：开发服务器可用、站点可预览、SVG favicon 生效。

## 项目概况
- 技术栈：Next.js App Router（v15）、TypeScript、TailwindCSS、Google Fonts（Geist/Geist Mono）。
- 目录结构（核心）：
  - `app/`：页面与布局（`layout.tsx`、`page.tsx`、`about|projects|roadmap|blog|contact`）
  - `app/components/`：`Navbar`、`PageShell`
  - `public/`：头像与资源图片（`avatar.png`、`wechat-qr.png` 等）
  - `app/favicon.svg`：站点图标（已在 `metadata.icons` 声明）
- 运行方式：
  - 开发：`npm run dev` → `http://localhost:3000/`
  - 构建：`npm run build`（建议继续使用 SVG 图标）

## 信息架构与导航
- 顶部导航（全站统一，来自 `Navbar`）：主页、关于我、项目经验、AI 路线图、博客文章、联系方式。
- 要求：高亮当前区块/页面；响应式布局；键盘可访问（Tab 顺序、焦点可见）。
- 页面路由：`/`、`/about`、`/projects`、`/roadmap`、`/blog`、`/contact`。

## 全局与样式要求
- 布局：
  - 全局 `RootLayout` 提供字体、导航、基础样式，子页面使用一致的内容容器与间距（`PageShell` 或统一容器）。
  - 顶部固定导航，内容区留出 `pt-14` 安全空间，避免遮挡。
- 视觉风格：
  - 深色背景渐变：`from-slate-900 via-purple-900 to-slate-900`。
  - 玻璃拟态卡片：`bg-white/5`、`backdrop-blur-sm`、`border-white/10~30`、圆角与阴影统一。
  - Hover 动画与轻微 `scale`，过渡时间 200–500ms 一致。
- 字体与字号：`Geist`、`Geist Mono`；标题、正文、说明文字分级明确。
- 可访问性：
  - 键盘导航与焦点管理：对话框（微信二维码）Trap Focus、点击遮罩/按钮关闭。
  - 语义化标签、`aria-*` 完整；图片 `alt`；交互元素 `aria-label`。
  - 对比度达标，深色背景上的文本清晰可读。

## 页面需求
### 首页 `/`
- 顶部导航条，随滚动高亮当前锚点（`home/about/projects/roadmap/blog/contact`）。
- 背景动态粒子/波纹点击效果，避免 SSR 水合不一致。
- 个人信息卡：头像（`/avatar.png`）、姓名、头衔、简介；CTA（链接 `/about`、`/contact`）。
- 模块：
  - 技能专长：3–6 个卡片（Icon + 标题 + 简述）。
  - 项目经验（摘要）：若干卡片，扩展到 `/projects`。
  - AI 路线图：3 列卡片（认知与工具、应用与集成、落地与治理）。
  - 博客精选：列表卡片，跳转 `/blog`。
  - 社交与渠道：GitHub、知乎、稀土掘金、公众号、微信按钮（点击弹出二维码对话框 `wechat-qr.png`，支持键盘操作和关闭）。
- 页脚：版权与年限。

### 关于我 `/about`
- 详细个人经历、擅长领域、里程碑、证书/荣誉（可复用卡片组件）。

### 项目经验 `/projects`
- 项目列表：标题、简介、职责/产出、技术栈、链接（仓库或演示）。
- 可扩展筛选或分组（按行业、类型）。

### AI 路线图 `/roadmap`
- 多阶段卡片：阶段标题 + 描述；可扩展关键任务、资源链接。

### 博客文章 `/blog`
- 文章列表页面（暂可静态占位），后续支持 MDX 或数据源接入。
- 卡片信息：标题、摘要、时间、标签、跳转详情。

### 联系方式 `/contact`
- 联系表单（后续接入 API）：姓名、邮箱、消息。
- 其他渠道直链：邮箱、微信、公众号、GitHub、知乎、掘金等。

## 资源与资产
- 站点图标：使用 `app/favicon.svg`，在 `metadata.icons` 中声明为 `icon/shortcut/apple`。
- 图片资源：头像 `/public/avatar.png`、微信二维码 `/public/wechat-qr.png`；其他静态资源统一命名与尺寸。

## SEO 与分享
- 全局 `metadata` 已配置：
  - `title`、`description`。
  - `openGraph`：`siteName/locale/type/images`。
  - `twitter`：`card/title/description/images`。
  - `alternates.canonical`。
- 子页可根据内容后续细化 `metadata`（如每页独立 OG 图）。

## 性能与质量
- 首屏资源控制：图片按需，使用合适尺寸与 `next/image`。
- 交互动画轻量化，避免过多同时触发的重绘。
- 构建需通过：`npm run build`。
- 无控制台报错、无 404/500、无 hydration 警告。

## 开发与运行
- 启动：`npm run dev` → `http://localhost:3000/`。
- 清理缓存：删除 `.next/`（遇到被锁定的 `trace`，先停服务再删）。
- 代码风格：保持 Tailwind 风格与组件化写法一致。

## 验收标准
- 图标显示正常：浏览器标签栏显示 SVG favicon，无报错。
- 首页功能完整：导航高亮、滚动定位、微信弹窗、CTA 跳转。
- 页面可访问：`/about`、`/projects`、`/roadmap`、`/blog`、`/contact`。
- 构建与运行无错误：`npm run build`、`npm run dev` 均成功。
- 样式一致：卡片、边框、阴影、圆角、动画统一。
- 可访问性达标：键盘可达、焦点可见、图像替代文本齐全。

## 后续迭代建议
- 内容充实：为各页面补全真实文本、图片与项目案例。
- 博客数据源：接入 MDX 或 CMS（Notion、Contentlayer、Sanity 等）。
- 表单后端：在 `/contact` 接入邮件服务或 Server Actions。
- 测试：为关键交互（导航、弹窗）增加单元/端到端测试。
- 部署：Vercel 或自有 Node 环境，配置环境变量与缓存策略。