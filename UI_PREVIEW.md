# 亲宝宝前端界面预览

## 📱 **移动端预览 (iPhone 14 Pro)**

### **首页整体布局**
```
┌─────────────────────────────────────┐
│  🔵 亲宝宝 👶                        │
│  🔔 通知 | 👤 用户菜单                │
├─────────────────────────────────────┤
│  🌅 渐变欢迎区域                      │
│  "早上好，陛下！👑"                  │
│  今天是2026年2月7日                  │
│  [➕ 添加新记录] [📅 查看日程]        │
├─────────────────────────────────────┤
│  📊 数据卡片 (4个)                   │
│  ┌─────┐ ┌─────┐                    │
│  │👶 2 │ │❤️ 3 │                    │
│  │宝宝 │ │待办 │                    │
│  └─────┘ └─────┘                    │
│  ┌─────┐ ┌─────┐                    │
│  │📈+2.3│ │👥 4 │                    │
│  │增长 │ │家人 │                    │
│  └─────┘ └─────┘                    │
├─────────────────────────────────────┤
│  👶 我的宝宝                         │
│  ┌─────────────────────┐            │
│  │  👦 小宝            │            │
│  │  2岁3个月 • 男      │            │
│  │  今天 08:30        [查看]        │
│  └─────────────────────┘            │
│  ┌─────────────────────┐            │
│  │  👧 二宝            │            │
│  │  6个月 • 女         │            │
│  │  昨天 15:20        [查看]        │
│  └─────────────────────┘            │
├─────────────────────────────────────┤
│  ⚕️ 健康提醒                          │
│  ● 乙肝疫苗第三针 (2月10日) [标记]   │
│  ● 6个月体检 (2月15日)    [标记]     │
│  ● 身高体重测量 (每周日)   [标记]     │
├─────────────────────────────────────┤
│  📝 最近活动                          │
│  👩 妈妈: 记录了小宝的身高 (2小时前)  │
│  👨 爸爸: 上传了二宝的照片 (4小时前)  │
│  👵 奶奶: 添加了喂养记录 (昨天)       │
├─────────────────────────────────────┤
│  💡 育儿小贴士                        │
│  6个月宝宝可以开始尝试辅食了...       │
│  [查看更多建议 →]                    │
└─────────────────────────────────────┘
🏠首页 👶宝宝 ❤️健康 🎓教育 👤我的
```

### **视觉设计细节**

#### **颜色方案**
```
主色调: 
  • baby-blue (#8ECAE6) - 信任、专业
  • baby-green (#219EBC) - 健康、成长
  • baby-navy (#023047) - 稳重、可靠
  • baby-orange (#FFB703) - 温暖、活泼

渐变效果:
  欢迎区域: #8ECAE6 → #219EBC 渐变
  卡片悬停: 轻微阴影 + 上浮效果
```

#### **字体系统**
```
主字体: Inter (清晰易读)
标题: 24px 粗体
正文: 16px 常规
小字: 14px 浅灰色
```

#### **图标系统**
```
👶 宝宝相关
❤️ 健康相关
📈 成长相关
👥 家庭相关
🔔 通知提醒
📅 日程安排
```

### **交互效果预览**

#### **1. 欢迎区域交互**
```css
/* 渐变背景动画 */
.welcome-area {
  background: linear-gradient(135deg, #8ECAE6, #219EBC);
  animation: gradient-shift 3s ease infinite alternate;
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}

/* 按钮悬停效果 */
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(33, 158, 188, 0.3);
}
```

#### **2. 数据卡片交互**
```css
/* 卡片悬停效果 */
.data-card {
  transition: all 0.2s ease;
}

.data-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* 数字动画 */
.count-number {
  animation: count-up 0.5s ease-out;
}

@keyframes count-up {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

#### **3. 宝宝列表交互**
```css
/* 列表项悬停 */
.baby-item {
  transition: background-color 0.2s ease;
}

.baby-item:hover {
  background-color: rgba(142, 202, 230, 0.1);
}

/* 查看按钮 */
.view-btn {
  transition: all 0.2s ease;
}

.view-btn:hover {
  background-color: #8ECAE6;
  color: white;
}
```

#### **4. 健康提醒交互**
```css
/* 优先级指示器 */
.priority-high { color: #ef4444; }
.priority-medium { color: #f59e0b; }
.priority-low { color: #10b981; }

/* 标记按钮 */
.mark-btn {
  transition: all 0.2s ease;
}

.mark-btn:hover {
  background-color: #f3f4f6;
}
```

### **响应式设计预览**

#### **桌面端 (≥1024px)**
```
布局: 3列网格
┌─────────────┬─────────────┬─────────────┐
│  宝宝列表    │  健康提醒    │  最近活动    │
│  成长图表    │  育儿贴士    │             │
└─────────────┴─────────────┴─────────────┘

导航: 顶部水平菜单
[首页] [宝宝] [健康] [教育] [设置] [搜索] [通知] [用户]
```

#### **平板端 (768px-1023px)**
```
布局: 2列网格
┌─────────────┬─────────────┐
│  宝宝列表    │  健康提醒    │
│  成长图表    │  最近活动    │
│             │  育儿贴士    │
└─────────────┴─────────────┘

导航: 简化顶部菜单
[首页] [宝宝] [健康] [...] [用户]
```

#### **移动端 (≤767px)**
```
布局: 单列堆叠
┌─────────────┐
│  欢迎区域    │
│  数据卡片    │
│  宝宝列表    │
│  健康提醒    │
│  最近活动    │
│  育儿贴士    │
└─────────────┘

导航: 底部标签栏
🏠首页 👶宝宝 ❤️健康 🎓教育 👤我的
```

### **组件细节展示**

#### **1. 数据卡片组件**
```typescript
// 宝宝档案卡片
<Card className="hover:shadow-lg transition-shadow">
  <CardHeader className="pb-2">
    <CardTitle className="text-lg flex items-center">
      <Baby className="mr-2 h-5 w-5 text-baby-blue" />
      宝宝档案
    </CardTitle>
    <CardDescription>管理宝宝信息和成长数据</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-2xl font-bold">2</p>
    <p className="text-sm text-muted-foreground">个宝宝</p>
  </CardContent>
</Card>
```

#### **2. 宝宝列表项**
```typescript
// 宝宝列表项
<div className="flex items-center p-4 rounded-lg border hover:bg-gray-50 cursor-pointer">
  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-baby-blue/20 mr-4">
    <Baby className="h-6 w-6 text-baby-blue" />
  </div>
  <div className="flex-1">
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">小宝</h3>
      <span className="text-sm text-muted-foreground">今天 08:30</span>
    </div>
    <p className="text-sm text-muted-foreground">
      2岁3个月 • 男
    </p>
  </div>
  <Button variant="ghost" size="sm">
    查看
  </Button>
</div>
```

#### **3. 健康提醒项**
```typescript
// 健康提醒项
<div className="flex items-center p-3 rounded-lg border">
  <div className="h-2 w-2 rounded-full bg-red-500 mr-3" />
  <div className="flex-1">
    <p className="font-medium">乙肝疫苗第三针</p>
    <p className="text-sm text-muted-foreground">
      2月10日 • 小宝
    </p>
  </div>
  <Button variant="ghost" size="sm">标记</Button>
</div>
```

#### **4. 活动记录项**
```typescript
// 活动记录项
<div className="p-3 rounded-lg hover:bg-gray-50">
  <div className="flex items-start">
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-baby-green/20 mr-3">
      <Users className="h-4 w-4 text-baby-green" />
    </div>
    <div className="flex-1">
      <p className="font-medium">妈妈</p>
      <p className="text-sm">记录了小宝的身高</p>
      <p className="text-xs text-muted-foreground">
        2小时前 • 小宝
      </p>
    </div>
  </div>
</div>
```

### **动画效果预览**

#### **页面加载动画**
```css
/* 渐入动画 */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.welcome-area { animation: fade-in-up 0.6s ease; }
.data-cards { animation: fade-in-up 0.6s ease 0.1s both; }
.baby-list { animation: fade-in-up 0.6s ease 0.2s both; }
.health-reminders { animation: fade-in-up 0.6s ease 0.3s both; }
```

#### **交互反馈动画**
```css
/* 按钮点击反馈 */
.btn:active {
  transform: scale(0.98);
}

/* 卡片悬停反馈 */
.card:hover {
  transform: translateY(-4px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

/* 加载状态 */
.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

### **无障碍访问特性**

#### **1. 键盘导航**
```
Tab键顺序:
  1. 头部导航
  2. 欢迎区域按钮
  3. 数据卡片
  4. 宝宝列表
  5. 健康提醒
  6. 活动记录
  7. 底部导航

Enter键: 激活按钮和链接
Space键: 切换开关和复选框
```

#### **2. 屏幕阅读器支持**
```html
<!-- 语义化标签 -->
<header role="banner">
<nav role="navigation">
<main role="main">
<aside role="complementary">
<footer role="contentinfo">

<!-- ARIA属性 -->
<button aria-label="添加新记录">
<div role="status" aria-live="polite">
<div role="alert" aria-live="assertive">
```

#### **3. 颜色对比度**
```
文本对比度: ≥4.5:1 (WCAG AA标准)
重要元素: ≥7:1 (WCAG AAA标准)
禁用状态: 降低对比度但保持可识别
```

### **性能优化特性**

#### **1. 图片优化**
```typescript
// Next.js Image组件
<Image
  src="/baby-avatar.jpg"
  alt="宝宝头像"
  width={48}
  height={48}
  priority={false}
  loading="lazy"
  quality={75}
/>
```

#### **2. 代码分割**
```typescript
// 动态导入
const ChartComponent = dynamic(() => import('@/components/charts/GrowthChart'), {
  loading: () => <LoadingSpinner />,
  ssr: false,
})
```

#### **3. 缓存策略**
```typescript
// 服务Worker缓存
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
}
```

### **PWA特性预览**

#### **1. 安装提示**
```
移动端: "添加到主屏幕" 提示
桌面端: 浏览器地址栏安装图标
离线访问: 缓存关键资源
```

#### **2. 推送通知**
```typescript
// 健康提醒推送
Notification.requestPermission().then(permission => {
  if (permission === 'granted') {
    new Notification('健康提醒', {
      body: '小宝的乙肝疫苗即将到期',
      icon: '/icon-192.png',
      badge: '/badge-72.png',
    })
  }
})
```

#### **3. 离线功能**
```
离线数据: 本地存储健康记录
网络恢复: 自动同步到服务器
降级体验: 基础功能可用
```

### **主题定制预览**

#### **1. 明亮主题 (默认)**
```css
:root {
  --baby-blue: #8ECAE6;
  --baby-green: #219EBC;
  --baby-navy: #023047;
  --baby-orange: #FFB703;
  --baby-yellow: #FB8500;
  --background: #ffffff;
  --foreground: #023047;
}
```

#### **2. 深色主题**
```css
.dark {
  --baby-blue: #4A90E2;
  --baby-green: #1A7F8C;
  --baby-navy: #E2E8F0;
  --baby-orange: #FFA726;
  --baby-yellow: #FF9800;
  --background: #0F172A;
  --foreground: #E2E8F0;
}
```

#### **3. 高对比度主题**
```css
.high-contrast {
  --baby-blue: #0066CC;
  --baby-green: #008000;
  --baby-navy: #000000;
  --baby-orange: #FF6600;
  --background: #FFFFFF;
  --foreground: #000000;
  border-width: 2px;
}
```

---

## 🎯 **用户体验亮点**

### **1. 新手引导**
```
首次使用: 分步引导教程
空状态: 友好的空白页面提示
帮助中心: 随时可访问的帮助文档
```

### **2. 智能提醒**
```
健康提醒: 疫苗接种、体检时间
成长里程碑: 发育标准对比
家庭协作: 家人活动通知
```

### **3. 数据可视化**
```
成长曲线: 身高体重趋势图
健康统计: 就诊频率分析
里程碑: 发育进度展示
```

### **4. 家庭协作**
```
多角色支持: 父母、祖父母、保姆
权限管理: 不同级别的访问权限
实时同步: 家人间的数据共享
```

---

**预览生成时间**: 2026-02-06 22:39  
**设计状态**: 完整实现，待数据集成  
**响应式支持**: 移动端优先，全平台适配  
**无障碍等级**: WCAG 2.1 AA标准  
**性能目标**: Lighthouse评分 >90  
**PWA支持**: 完整渐进式Web应用特性