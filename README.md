# 凌霄管理系统 · LingXiao Admin

> **凌霄 · 志存高远** — AI 驱动的全栈现代后台管理系统

![效果截图](./效果截图.png)

---

## 📖 项目简介

凌霄管理系统是一个**前后端分离的 AI 驱动**现代后台管理模板，采用 **Gin (Go) + React (Vite)** 技术栈，以**凌霄紫 + 深空蓝**为设计主题，融合赛博朋克美学与未来科技感。

- **前端**：React 18 + Vite 5，玻璃拟态 + 3D 悬浮 + 动态渐变 + 星云粒子背景
- **后端**：Gin 框架（待开发）
- **数据**：前端 Mock 数据，后续接入真实 API

|  |  |
|---|---|
| **设计主题** | 凌霄紫 + 深空蓝 — 星云紫 `#7c3aed` + 深空蓝 `#0a0e27` + 极光青 `#06b6d4` |
| **布局** | 顶部固定 Header · 左侧固定 Sidebar · 内容自适应滚动 · 全屏撑满 |
| **AI 驱动** | 从设计到实现全流程由 AI 生成、优化、迭代 |

---

## 🚀 技术栈

### 前端 Frontend

| 技术 | 用途 |
|------|------|
| **React 18** | 现代声明式 UI 框架 |
| **Vite 5** | 极速开发服务器 & 构建工具 |
| **CSS3** | 玻璃拟态 / 3D Transform / Grid / Flex / 自定义动画 |

### 后端 Backend（待开发）

| 技术 | 用途 |
|------|------|
| **Go / Gin** | 高性能 HTTP API 框架 |
| **GORM** | ORM 数据库操作 |
| **JWT** | 用户认证与授权 |

---

## ✨ 核心特性

- 🌐 **三段式经典布局** — 顶部固定 · 左侧固定 · 内容自适应滚动 · 全屏撑满
- 🪟 **玻璃拟态 (Glassmorphism)** — `backdrop-filter: blur()` × 半透明毛玻璃
- 🌀 **3D 悬浮交互** — `perspective(800px) rotateX/Y` 立体倾斜，spring 弹性缓动
- 🌌 **星云粒子背景** — 动态渐变网格 + 浮动脉冲光斑呼吸动画
- 🔮 **霓虹发光系统** — 边框呼吸脉冲 / 发光 LED 数字 / 紫色内发光
- 📊 **柱状图逐柱弹性入场** — bar-rise 动画 + 0.05s~0.6s 交错延迟
- ✨ **微交互细节** — 菜单 slide-in 入场 / ONLINE 指示灯 / 极光青角标
- 🔮 **凌霄紫科技风** — 深空蓝 `#0a0e27` + 星云紫 `#7c3aed` + 极光青 `#06b6d4`

---

## 📁 项目结构

```
RuyiGAdmin/
├── .gitignore
├── README.md
├── 效果截图.png              # 系统效果截图
├── backend/                  # Gin 后端（待开发）
│   └── ...
├── frontend/                 # React 前端
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx          # 入口
│       ├── App.jsx           # 根组件
│       ├── App.css           # 主布局样式
│       ├── styles/
│       │   └── theme.css     # 主题系统 · 动画关键帧
│       ├── mock/
│       │   └── dashboardData.js  # Mock 数据
│       └── components/
│           ├── Layout/
│           │   ├── Layout.jsx    # 三段式 Grid 布局容器
│           │   ├── Header.jsx/css   # 顶部导航栏
│           │   └── Sidebar.jsx/css  # 左侧导航菜单
│           └── Dashboard/
│               ├── Dashboard.jsx/css   # 仪表盘主页
│               ├── StatCard.jsx/css    # 统计卡片
│               ├── BarChart.jsx/css    # 柱状图
│               ├── DataTable.jsx/css   # 数据表格
│               ├── QuickActions.jsx/css # 快捷操作面板
│               └── StatusPanel.jsx/css  # 系统状态面板
```

---

## 🔧 快速开始

### 前置条件

- **Node.js** ≥ 18
- **npm** ≥ 9

### 启动前端

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
# → 访问 http://localhost:3000
```

---

## 🎨 主题定制

主题变量集中在 `frontend/src/styles/theme.css` 的 `:root` 中：

```css
:root {
  --bg-primary: #0a0e27;          /* 主背景 - 深空蓝 */
  --nebula-purple: #7c3aed;       /* 星云紫 */
  --aurora-cyan: #06b6d4;          /* 极光青 */
  --deep-violet: #5b21b6;          /* 深紫 */
  --cyber-blue: #3b82f6;           /* 赛博蓝 */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* 弹性缓动 */
}
```

---

## 🤖 AI 驱动开发

本项目从零开始由 AI 智能体 **凌霄** 全流程驱动：

1. **架构设计** — 基于用户需求制定前后端分离方案
2. **代码实现** — React + Vite + CSS 全手动编码
3. **主题优化** — AI UI 专家并行讨论、综合实施
4. **迭代完善** — 玻璃拟态 / 3D 悬停 / 星云背景 / 霓虹发光
5. **持续演进** — 后端 Gin 模块即将接入

---

## 📜 许可证

MIT License

---

**凌霄** · 志存高远
