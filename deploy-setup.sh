#!/bin/bash

# 亲宝宝项目部署设置脚本
echo "🚀 亲宝宝项目部署准备开始..."
echo "======================================"

# 检查必要工具
echo "1. 检查必要工具..."
which git >/dev/null 2>&1 || { echo "❌ Git未安装"; exit 1; }
which curl >/dev/null 2>&1 || { echo "❌ curl未安装"; exit 1; }
echo "✅ 必要工具检查通过"

# 设置Git配置
echo ""
echo "2. 配置Git..."
git config --global user.email "royal1980023@gmail.com"
git config --global user.name "Daniel C"
echo "✅ Git配置完成"

# 初始化Git仓库（如果未初始化）
echo ""
echo "3. 初始化Git仓库..."
if [ ! -d ".git" ]; then
    git init
    echo "✅ Git仓库初始化完成"
else
    echo "✅ Git仓库已存在"
fi

# 添加所有文件
echo ""
echo "4. 添加文件到Git..."
git add .
COMMIT_COUNT=$(git status --porcelain | wc -l)
echo "✅ 添加了 $COMMIT_COUNT 个变更文件"

# 创建提交
echo ""
echo "5. 创建提交..."
git commit -m "部署准备: 亲宝宝项目完整代码

- Next.js 15 + TypeScript + Tailwind CSS
- 完整的前端页面设计
- 认证系统和API框架
- 数据库设计和配置
- 响应式设计和PWA支持
- 项目文档和说明

部署时间: $(date '+%Y-%m-%d %H:%M:%S')" || echo "⚠️ 提交可能失败或无新变更"

# 显示项目状态
echo ""
echo "6. 项目状态摘要..."
echo "   文件总数: $(find . -type f -name "*.tsx" -o -name "*.ts" -o -name "*.js" -o -name "*.json" -o -name "*.md" | wc -l)"
echo "   代码行数: $(find . -name "*.tsx" -o -name "*.ts" -o -name "*.js" | xargs cat 2>/dev/null | wc -l)"
echo "   文档字数: $(find . -name "*.md" | xargs cat 2>/dev/null | wc -c)"

# 创建部署说明
echo ""
echo "7. 创建部署说明..."
cat > DEPLOYMENT.md << 'EOF'
# 亲宝宝项目部署说明

## 项目信息
- **项目名称**: 亲宝宝 (QinBaoBao)
- **技术栈**: Next.js 15, TypeScript, Tailwind CSS, Prisma, PostgreSQL
- **部署平台**: Vercel (推荐) 或 Netlify

## 环境变量要求
```
# 数据库配置
DATABASE_URL=postgresql://user:password@localhost:5432/qinbaobao

# NextAuth配置
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key-here

# 可选: Google OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

## 部署步骤
1. 推送代码到GitHub仓库
2. 在Vercel导入GitHub仓库
3. 配置环境变量
4. 部署并获取在线链接

## 项目结构
```
qinbaobao/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 根布局
│   └── api/               # API路由
├── components/            # React组件
├── lib/                   # 工具函数
├── prisma/                # 数据库Schema
└── public/                # 静态资源
```

## 开发命令
```bash
# 安装依赖
npm install

# 开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 数据库迁移
npx prisma migrate dev
```

## 技术支持
如有问题，请联系: royal1980023@gmail.com
EOF

echo "✅ 部署说明创建完成"

echo ""
echo "======================================"
echo "🎉 部署准备完成！"
echo "下一步: 使用GitHub令牌推送代码到仓库"
echo "仓库: https://github.com/dongcier2022/qinbaobao-demo"
echo "======================================"