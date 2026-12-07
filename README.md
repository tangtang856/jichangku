# 机场仓库（jichangku.wiki）

纯静态 HTML + 原生 CSS + 零依赖原生 JS 搭建的「机场仓库」网站，围绕核心关键词「**首选机场推荐**」，系统组织机场推荐、机场排行、机场测评、知识库、使用教程与博客文章六大核心栏目。

## 目录结构

```text
.
├── index.html                  # 首页
├── about.html                  # 关于我们
├── disclaimer.html             # 免责声明与联系说明
├── sitemap.xml                 # 站点地图 (https://jichangku.wiki/sitemap.xml)
├── robots.txt                  # 搜索引擎爬虫规则
├── css/
│   └── style.css               # 独立原生 CSS 样式（支持深浅色与移动端响应式）
├── js/
│   └── main.js                 # 轻量原生 JS（站内搜索、联络弹窗、主题切换、移动端菜单，兼容 file://）
├── images/                     # SVG 配图与 OG 分享图
├── recommend/                  # 机场推荐栏目
│   ├── index.html
│   ├── streaming-and-ai.html
│   └── budget-entry.html
├── ranking/                    # 机场排行栏目
│   ├── index.html
│   ├── monthly-stability.html
│   └── cost-performance.html
├── reviews/                    # 机场测评栏目（15 家品牌独立测评档案）
│   ├── index.html
│   └── ...
├── wiki/                       # 知识库栏目
│   ├── index.html
│   ├── iepl-iplc-vs-relay.html
│   ├── protocols-explained.html
│   └── faq.html
├── tutorials/                  # 使用教程栏目
│   ├── index.html
│   ├── clash-verge-quickstart.html
│   └── shadowrocket-ios-guide.html
└── blog/                       # 博客文章栏目
    ├── index.html
    ├── how-to-avoid-runaway-airports.html
    └── 2027-network-trends.html
```

## 本地预览方式

- **直接双击打开（`file://` 协议）**：双击根目录下的 `index.html` 即可在浏览器中直接打开。所有 CSS（`css/style.css`、`../css/style.css`）、JS（`js/main.js`、`../js/main.js`）、图片及站内页面跳转均采用标准相对路径，支持离线完整浏览、站内搜索、联络弹窗、主题切换与跨栏目跳转。
- **本地静态服务器预览（可选）**：如需模拟线上 HTTP 环境，可在根目录执行任意静态服务器命令（例如 `npx serve .` 或 `python -m http.server 8080`）。

## 部署到正式域名 `jichangku.wiki`

本站点为纯静态文件，**无需任何构建步骤或 Node 运行环境**，直接将整个根目录上传即可上线：

- **Cloudflare Pages / Vercel / Netlify**：无需配置 Build Command，Output Directory 直接设为根目录（`.`），绑定域名 `jichangku.wiki`。
- **自有 Nginx / Apache 服务器**：将全部文件上传至站点根目录（如 `/var/www/jichangku.wiki`），配置 HTTPS 即可访问。
