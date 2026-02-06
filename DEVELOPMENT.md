# 亲宝宝项目开发指南

## 开发环境设置

### 1. 系统要求
- Node.js 18+ (推荐20+)
- npm 9+ 或 pnpm 8+ 或 yarn 1.22+
- PostgreSQL 14+
- Git

### 2. 环境配置
```bash
# 克隆项目
git clone https://github.com/dongcier/qinbaobao.git
cd qinbaobao

# 安装依赖
npm install
# 或使用 pnpm
pnpm install

# 复制环境变量文件
cp .env.example .env.local

# 编辑 .env.local 文件，填写实际配置
```

### 3. 数据库设置
```bash
# 安装 PostgreSQL (如未安装)
# Ubuntu/Debian:
sudo apt update
sudo apt install postgresql postgresql-contrib

# 创建数据库和用户
sudo -u postgres psql
CREATE DATABASE qinbaobao;
CREATE USER qinbaobao_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE qinbaobao TO qinbaobao_user;
\q

# 更新 .env.local 中的 DATABASE_URL
DATABASE_URL="postgresql://qinbaobao_user:your_password@localhost:5432/qinbaobao"

# 运行数据库迁移
npx prisma migrate dev --name init
```

### 4. 启动开发服务器
```bash
# 启动开发服务器
npm run dev
# 或
pnpm dev

# 访问 http://localhost:3000
```

## 项目结构

```
qinbaobao/
├── app/                    # Next.js App Router
│   ├── api/               # API路由
│   ├── dashboard/         # 仪表板页面
│   ├── babies/            # 宝宝相关页面
│   ├── health/            # 健康管理页面
│   ├── education/         # 教育指导页面
│   ├── settings/          # 设置页面
│   └── layout.tsx         # 根布局
├── components/            # 可复用组件
│   ├── ui/               # UI基础组件
│   ├── layout/           # 布局组件
│   ├── forms/            # 表单组件
│   ├── charts/           # 图表组件
│   └── shared/           # 共享组件
├── lib/                   # 工具函数和库
│   ├── api/              # API客户端
│   ├── db/               # 数据库操作
│   ├── auth/             # 认证相关
│   ├── utils/            # 工具函数
│   └── validations/      # 数据验证
├── prisma/               # 数据库Schema和迁移
├── public/               # 静态资源
├── styles/               # 全局样式
├── tests/                # 测试文件
└── package.json          # 项目依赖
```

## 开发规范

### 代码风格
- 使用 TypeScript 严格模式
- 遵循 ESLint 和 Prettier 配置
- 组件使用函数式组件和 React Hooks
- 使用 Tailwind CSS 进行样式编写

### 提交规范
```bash
# 提交信息格式
<类型>: <描述>

# 类型示例:
feat:     新功能
fix:      修复bug
docs:     文档更新
style:    代码格式调整
refactor: 代码重构
test:     测试相关
chore:    构建过程或辅助工具
```

### 分支策略
```
main        - 主分支，生产环境代码
develop     - 开发分支，集成测试
feature/*   - 功能开发分支
bugfix/*    - bug修复分支
release/*   - 发布分支
```

## 技术栈使用指南

### Next.js 15 (App Router)
- 使用 Server Components 优先
- 客户端交互使用 Client Components
- 路由使用 App Router 约定
- API 路由使用 Route Handlers

### Prisma ORM
```typescript
// 查询示例
const babies = await prisma.baby.findMany({
  where: { familyId },
  include: { growthRecords: true },
  orderBy: { birthDate: 'desc' },
});

// 创建示例
const baby = await prisma.baby.create({
  data: {
    name: '宝宝名字',
    familyId,
    gender: 'MALE',
    birthDate: new Date('2025-01-01'),
  },
});
```

### Tailwind CSS
- 使用 JIT 模式
- 遵循设计系统 token
- 使用 @apply 提取重复样式
- 响应式设计使用断点前缀

### 状态管理 (Zustand)
```typescript
// store 示例
import { create } from 'zustand';

interface BabyStore {
  currentBaby: Baby | null;
  setCurrentBaby: (baby: Baby | null) => void;
  babies: Baby[];
  setBabies: (babies: Baby[]) => void;
}

export const useBabyStore = create<BabyStore>((set) => ({
  currentBaby: null,
  setCurrentBaby: (baby) => set({ currentBaby: baby }),
  babies: [],
  setBabies: (babies) => set({ babies }),
}));
```

## 测试指南

### 单元测试 (Jest)
```bash
# 运行所有测试
npm test

# 运行特定测试
npm test -- components/Button.test.tsx

# 监视模式
npm run test:watch

# 覆盖率报告
npm run test:coverage
```

### E2E 测试 (Playwright)
```bash
# 运行 E2E 测试
npm run e2e

# 使用 UI 模式
npm run e2e:ui

# 生成测试报告
npx playwright show-report
```

## 部署指南

### 开发环境
```bash
# 使用 Vercel 部署
vercel

# 或使用 Docker
npm run docker:build
npm run docker:run
```

### 生产环境
1. 配置生产环境变量
2. 运行数据库迁移
3. 构建生产版本
4. 部署到 Vercel/Railway

## 常见问题

### 数据库连接问题
```bash
# 检查 PostgreSQL 服务状态
sudo systemctl status postgresql

# 检查连接
psql -h localhost -U qinbaobao_user -d qinbaobao
```

### 依赖安装问题
```bash
# 清理缓存
npm cache clean --force
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 类型检查问题
```bash
# 运行类型检查
npm run type-check

# 修复常见类型问题
npx tsc --noEmit --skipLibCheck
```

## 开发工具推荐

### VS Code 扩展
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Prisma
- GitLens

### 浏览器扩展
- React Developer Tools
- Redux DevTools (如需)
- JSON Formatter

### 命令行工具
- pnpm (包管理)
- zx (脚本编写)
- jq (JSON处理)
- httpie (HTTP客户端)

## 性能优化

### 前端优化
- 使用 React.memo 和 useMemo
- 代码分割和懒加载
- 图片优化和懒加载
- 服务端渲染优化

### 后端优化
- 数据库查询优化
- 缓存策略
- 批量操作
- 连接池配置

## 安全注意事项

### 数据安全
- 永远不要在前端暴露敏感信息
- 使用环境变量存储密钥
- 实施输入验证和清理
- 使用 HTTPS

### 认证安全
- 使用安全的密码哈希
- 实施速率限制
- 使用 CSRF 保护
- 定期更新依赖

---
**最后更新**: 2026-02-06  
**维护者**: 发财 🐉 (技术助理)