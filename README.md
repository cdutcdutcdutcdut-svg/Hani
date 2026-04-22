# 哈尼印象 - 哈尼族文化公益网站

一个展示哈尼族文化的静态网站。

## 部署说明

### 方式一：GitHub Pages（免费）

1. 登录 [GitHub](https://github.com)
2. 点击 "New repository" 创建新仓库
   - Repository name: `hani-website`
   - 选择 "Public"
   - 点击 "Create repository"

3. 上传文件
   - 点击 "uploading an existing file"
   - 将 `d:\明朝` 文件夹内的所有文件拖入上传
   - 包括: `index.html`, `about.html`, `terrace.html`, `festival.html`, `heritage.html`, `charity.html`, `library.html`
   - 以及 `css/`, `js/`, `images/` 文件夹

4. 开启 GitHub Pages
   - 点击 "Settings"
   - 左侧点击 "Pages"
   - Branch 选择 "main"
   - 点击 "Save"
   - 等待1-2分钟即可获得访问链接

### 方式二：Vercel（免费，更简单）

1. 访问 [Vercel](https://vercel.com) 并用 GitHub 登录
2. 点击 "Add New Project"
3. 选择 "Import Project"
4. 拖入 `d:\明朝` 文件夹
5. 自动部署，获得链接

## 文件结构

```
hani-website/
├── index.html          # 首页
├── about.html          # 走进哈尼
├── terrace.html        # 梯田文化
├── festival.html      # 节庆民俗
├── heritage.html      # 文化传承
├── charity.html       # 公益行动
├── library.html       # 资料库
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── main.js        # 交互脚本
└── images/            # 图片文件夹
```

## 本地预览

双击 `index.html` 即可在浏览器中打开预览。