# 🐟 青鲤 · QingLi

> 全国高校学生生态平台 — 连接校园生活，挖掘学生价值

[![Java](https://img.shields.io/badge/Java-17-orange)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-teal)](https://fastapi.tiangolo.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ed)](https://docs.docker.com/compose/)

---

## 📖 项目简介

青鲤是一个面向全国高校学生的综合生态平台，集校园工具、情绪树洞、二手交易、动态社区、消息通知于一体。项目采用「先单体、后拆分」的务实演进策略，用最小的基础设施成本支撑 MVP 阶段 5 万用户量级。

**核心设计理念：够用就好，渐进演进，团队友好。**

---

## 🧩 功能模块

| 模块 | 功能 | 说明 |
|------|------|------|
| **校园轻工具** | 课表、考试、自习室、打卡 | 高频校园场景全覆盖 |
| **情绪树洞** | 匿名倾诉 + AI 情绪洞察 | Python 算法服务实时分析 |
| **二手传承** | 闲置交易、教材流转 | 校内交易，安全可信 |
| **此刻动态** | 图文动态、话题圈子 | 校园版「朋友圈」 |
| **消息通知** | 私信、评论、系统通知 | 实时推送 |
| **个人中心** | 用户画像、能力图谱 | 数据驱动成长记录 |
| **管理后台** | 用户管理、内容审核、数据大盘 | 运营支撑 |

---

## 🏗 技术架构

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  微信小程序   │  │   H5网页端   │  │  管理后台    │
│  Taro 3.x    │  │ React+Vite   │  │ React+Antd   │
└──────────────┘  └──────────────┘  └──────────────┘
                         ↓
              ┌─────────────────────┐
              │   Nginx (反向代理)   │
              └─────────────────────┘
               ↓                    ↓
┌──────────────────────┐  ┌──────────────────────┐
│  Spring Boot 模块化   │  │   Python FastAPI     │
│  (用户/内容/社交/交易) │←→│   (推荐/情绪AI/图谱)  │
└──────────────────────┘  └──────────────────────┘
               ↓
 ┌──────────────────────────────┐
 │  MySQL 8.0  │  Redis 7.0    │
 └──────────────────────────────┘
```

**架构演进路线：** 模块化单体（MVP）→ 按需微服务拆分（扩展期）

---

## 🛠 技术栈

### 后端
- **框架**: Spring Boot 3.x + Gradle 多模块
- **安全**: Spring Security + JWT
- **数据库**: MySQL 8.0（主从）+ Redis 7.0
- **存储**: 阿里云 OSS

### 前端
- **管理端 / PC端 / Web端**: React 18 + TypeScript + Vite + Ant Design 5
- **小程序**: Taro 3.x + React（规划中）
- **状态管理**: Zustand + TanStack Query

### 算法服务
- **框架**: Python + FastAPI
- **能力**: 内容推荐 / 情绪分析 / 能力图谱

### DevOps
- **容器化**: Docker + Docker Compose
- **反向代理**: Nginx

---

## 📁 项目结构

```
qingli/
├── qingli-server/      # Java 后端（Spring Boot 模块化单体）
│   ├── qingli-app/       # 启动模块
│   ├── qingli-common/    # 公共模块（认证/配置/异常）
│   ├── qingli-user/      # 用户模块
│   ├── qingli-content/   # 内容模块
│   ├── qingli-social/    # 社交模块
│   ├── qingli-trade/     # 交易模块
│   ├── qingli-campus/    # 校园工具模块
│   ├── qingli-notification/  # 通知模块
│   └── sql/              # 初始化SQL
├── qingli-admin/       # 管理后台（React + Ant Design）
├── qingli-pc/          # PC Web端（React + Vite）
├── qingli-web/         # 移动 Web端（React + Vite）
├── algorithm-service/  # 算法服务（Python + FastAPI）
│   ├── app/routers/      # recommend / sentiment / ability
│   └── Dockerfile
├── docker-compose.yml  # 一键部署编排
└── 技术架构.md          # 完整架构文档
```

---

## 🚀 快速开始

### 前置条件

- JDK 17+
- Node.js 18+
- Python 3.10+
- Docker & Docker Compose

### 一键启动（推荐）

```bash
# 克隆项目
git clone https://github.com/your-org/qingli.git
cd qingli

# 启动所有服务（MySQL + Redis + 后端 + 算法服务 + Nginx）
docker-compose up -d
```

服务启动后：
- **后端 API**: http://localhost:8080
- **算法服务**: http://localhost:8000/docs （FastAPI 自动文档）

### 前端开发

```bash
# 管理后台
cd qingli-admin && npm install && npm run dev

# PC Web端
cd qingli-pc && npm install && npm run dev

# 移动 Web端
cd qingli-web && npm install && npm run dev
```

### 后端开发

```bash
cd qingli-server

# Windows
gradlew.bat bootRun

# Linux/macOS
./gradlew bootRun
```

---

## 📊 版本规划

| 阶段 | 时间 | 目标 |
|------|------|------|
| **MVP** | 0-6 月 | 模块化单体上线，核心功能跑通，目标 5 万用户 |
| **扩展期** | 7-12 月 | 按业务拆微服务，性能优化，功能迭代 |
| **成熟期** | 12 月+ | 多校园覆盖，AI 能力深化，商业变现探索 |

---

## 👥 团队

- **团队规模**: 9 人
- **后端**: 2 人 | **前端**: 3 人 | **算法**: 2 人 | **产品/设计**: 2 人

---

## 📄 许可证

本项目仅供学习交流使用。

---

<p align="center">
  <sub>🐟 青鲤 — 跃过校园的龙门，游向更广阔的未来</sub>
</p>
