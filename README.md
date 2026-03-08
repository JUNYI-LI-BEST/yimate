# Yimate - 留学生租房与室友匹配平台

![Yimate](https://via.placeholder.com/1200x400/2B58A6/ffffff?text=Yimate)

Yimate 是一个专为留学生打造的租房与室友匹配平台。目标用户是在美国留学的中国学生群体，他们需要解决租房和找室友的痛点。

## 技术栈

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **部署**: Vercel

## 功能特性

- 房源搜索与筛选
- 室友匹配
- 用户认证系统
- 房源详情与收藏
- 在线联系房东
- 帮助中心

## 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装

```bash
# 安装依赖
npm install

# 复制环境变量
cp .env.local.example .env.local

# 运行开发服务器
npm run dev
```

访问 http://localhost:3000

### 构建

```bash
# 生产构建
npm run build

# 启动生产服务器
npm run start
```

## 项目结构

```
yimate/
├── src/
│   ├── app/                    # Next.js App Router 页面
│   │   ├── (auth)/            # 认证相关页面
│   │   ├── properties/        # 房源相关
│   │   ├── roommates/         # 室友相关
│   │   ├── help/              # 帮助中心
│   │   └── page.tsx           # 首页
│   ├── components/            # React 组件
│   │   ├── ui/                # 基础 UI 组件
│   │   ├── layouts/           # 布局组件
│   │   └── features/          # 业务功能组件
│   ├── lib/                   # 工具函数
│   └── types/                 # TypeScript 类型定义
├── public/                    # 静态资源
└── package.json
```

## 环境变量

请参考 `.env.local.example` 文件配置以下环境变量：

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# 其他服务
RESEND_API_KEY=your_resend_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

## 许可证

MIT License
