# 亲宝宝项目 - 技术架构设计

## 架构设计原则

### 核心原则
1. **简单优先**: 避免过度设计，快速迭代
2. **移动优先**: 优先保证移动端体验
3. **安全第一**: 数据隐私和安全是生命线
4. **可扩展性**: 支持业务快速增长
5. **成本控制**: 合理利用云服务，控制成本

## 整体架构图

```
┌─────────────────────────────────────────────────────────┐
│                   用户端 (Client)                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │   Web    │  │  Mobile  │  │   PWA    │              │
│  │ (Next.js)│  │(React Native)│(Progressive Web App)│
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                  API网关/负载均衡                         │
│                  (Cloudflare/Vercel)                     │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                    后端服务层                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Next.js  │  │  Auth    │  │  File    │              │
│  │ API Routes│ │ Service  │  │ Storage  │              │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                    数据存储层                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │PostgreSQL│  │  Redis   │  │  Object  │              │
│  │ (主数据库)│  │  (缓存)  │  │  Storage │              │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                    第三方服务                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ 微信通知 │  │ 短信服务 │  │ 邮件服务 │              │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
```

## 技术栈选择

### 前端技术栈
```yaml
框架: Next.js 15 (App Router)
语言: TypeScript 5.0+
样式: 
  - Tailwind CSS 3.0+
  - Shadcn/ui (组件库)
  - Framer Motion (动画)
状态管理: Zustand
表单处理: React Hook Form + Zod
图表库: Recharts
地图组件: Mapbox GL
富文本编辑器: TipTap
日期处理: date-fns
国际化: next-intl
```

### 后端技术栈
```yaml
# 选项A: Next.js全栈 (推荐)
框架: Next.js 15 API Routes
ORM: Prisma
认证: NextAuth.js
文件上传: Uploadthing
任务队列: Bull (Redis)
实时通信: Socket.io

# 选项B: 分离后端
API框架: FastAPI (Python) 或 NestJS (Node.js)
数据库: PostgreSQL + Prisma
缓存: Redis
消息队列: RabbitMQ
```

### 数据库设计
```sql
-- 核心表结构示例
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255),
  family_id UUID REFERENCES families(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE babies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID NOT NULL REFERENCES families(id),
  name VARCHAR(100) NOT NULL,
  gender VARCHAR(10),
  birth_date DATE NOT NULL,
  birth_weight DECIMAL(5,2), -- 公斤
  birth_height DECIMAL(5,2), -- 厘米
  avatar_url TEXT,
  medical_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_babies_family ON babies(family_id);
CREATE INDEX idx_babies_birth_date ON babies(birth_date);
```

### 移动端技术栈
```yaml
# 选项A: React Native (跨平台)
框架: React Native 0.75+
导航: React Navigation
状态管理: Zustand
UI组件: React Native Paper
推送通知: Firebase Cloud Messaging

# 选项B: Flutter (性能更好)
框架: Flutter 3.0+
状态管理: Riverpod
路由: Go Router
本地存储: Hive

# 选项C: PWA优先 (成本最低)
技术: Next.js PWA配置
离线支持: Workbox
推送通知: Web Push API
安装提示: beforeinstallprompt
```

## 部署架构

### 开发环境
```yaml
本地开发:
  - Docker Compose (数据库、Redis)
  - Node.js 20+
  - pnpm 包管理
  - VS Code + 必要插件

代码仓库:
  - GitHub (主仓库)
  - 分支策略: Git Flow
  - PR审核流程
  - 自动化测试
```

### 测试环境
```yaml
部署平台: Vercel Preview Deployments
数据库: Neon (PostgreSQL分支)
缓存: Upstash Redis
文件存储: Uploadthing开发环境
监控: Sentry (错误跟踪)
```

### 生产环境
```yaml
前端部署:
  - Vercel (自动部署、CDN、SSL)
  - 自定义域名配置
  - 性能监控

后端部署:
  - Vercel Serverless Functions (Next.js API)
  - 或 Railway / Render (独立后端)
  - 自动扩缩容配置

数据库:
  - Neon PostgreSQL (Serverless)
  - 自动备份
  - 读写分离配置

缓存:
  - Upstash Redis
  - 持久化配置
  - 监控告警

文件存储:
  - AWS S3 + CloudFront
  - 或 Cloudinary (图片优化)
  - 或 Uploadthing (全托管)
```

## 安全架构

### 数据安全
```yaml
传输安全:
  - HTTPS强制启用
  - HSTS头设置
  - TLS 1.3+ 配置

数据加密:
  - 敏感字段加密存储
  - 数据库连接加密
  - 备份数据加密

认证授权:
  - JWT + Refresh Token
  - 会话管理
  - 权限粒度控制
  - 2FA支持

API安全:
  - 速率限制
  - 请求验证
  - SQL注入防护
  - XSS/CSRF防护
```

### 隐私保护
```yaml
数据最小化:
  - 只收集必要数据
  - 定期数据清理
  - 匿名化处理

用户控制:
  - 数据导出功能
  - 账户删除功能
  - 隐私设置选项

合规性:
  - GDPR合规设计
  - 儿童隐私保护
  - 数据使用透明
```

## 监控与运维

### 监控体系
```yaml
应用性能监控:
  - Sentry (错误跟踪)
  - LogRocket (会话回放)
  - Vercel Analytics

基础设施监控:
  - Uptime Robot (可用性)
  - Datadog (全栈监控)
  - 自定义健康检查

业务监控:
  - 用户行为分析
  - 功能使用统计
  - 转化漏斗分析
```

### 日志系统
```yaml
结构化日志:
  - JSON格式日志
  - 日志级别管理
  - 上下文信息

日志收集:
  - 集中式日志存储
  - 实时日志查询
  - 日志告警规则

审计日志:
  - 关键操作记录
  - 数据变更追踪
  - 合规审计支持
```

## 开发工作流

### 代码规范
```yaml
代码质量:
  - ESLint + Prettier
  - TypeScript严格模式
  - Husky Git钩子

测试策略:
  - 单元测试: Jest + React Testing Library
  - 集成测试: Playwright
  - E2E测试: Cypress

文档:
  - 代码注释规范
  - API文档 (Swagger/OpenAPI)
  - 架构决策记录
```

### CI/CD流程
```yaml
GitHub Actions工作流:
  1. 代码检查 (lint, type-check)
  2. 单元测试运行
  3. 构建验证
  4. 部署到测试环境
  5. 集成测试
  6. 部署到生产环境

部署策略:
  - 蓝绿部署
  - 金丝雀发布
  - 功能开关
```

## 成本估算

### 初期成本 (MVP阶段)
```yaml
域名和SSL: $20/年
Vercel Hobby: $0 (免费额度)
Neon PostgreSQL: $0-20/月
Upstash Redis: $0-10/月
Cloudinary: $0-25/月
Sentry: $0-26/月
短信服务: 按使用量计费
总计: $50-100/月
```

### 增长阶段成本
```yaml
Vercel Pro: $20/月
Neon Pro: $50-100/月
Upstash Pro: $50/月
Cloudinary Pro: $100/月
Sentry Team: $80/月
CDN流量: 按使用量
总计: $300-500/月 (万级用户)
```

## 技术风险与应对

### 技术风险
1. **性能瓶颈**: 数据量增长后的查询性能
2. **安全漏洞**: 敏感数据泄露风险
3. **第三方依赖**: 服务不稳定或API变更
4. **移动端兼容**: 不同设备适配问题

### 应对策略
1. **性能优化**: 数据库索引、查询优化、缓存策略
2. **安全审计**: 定期安全扫描、渗透测试
3. **依赖管理**: 锁定版本、备用方案、监控告警
4. **测试覆盖**: 多设备测试、自动化测试

## 技术决策记录

### 决策1: Next.js全栈 vs 分离架构
**选择**: Next.js全栈架构
**理由**: 
- 开发效率高，前后端统一
- Vercel部署简单，成本低
- 适合初创项目快速迭代
- 陛下已有Next.js技能基础

### 决策2: PostgreSQL vs MongoDB
**选择**: PostgreSQL
**理由**:
- 数据结构稳定，关系明确
- ACID事务支持
- 成熟生态，工具丰富
- 与Prisma ORM配合好

### 决策3: PWA优先 vs 原生应用
**选择**: PWA优先，React Native备选
**理由**:
- 开发成本低，迭代快
- 跨平台，无需应用商店审核
- 用户无需下载安装
- 可逐步增强为原生体验

---
**架构设计版本**: v1.0  
**设计时间**: 2026-02-06  
**下次评审**: 2026-02-20  
**设计者**: 发财 🐉 (技术助理)