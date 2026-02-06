import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Baby, Calendar, Heart, TrendingUp, Users, Bell } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container py-6">
        {/* 欢迎区域 */}
        <section className="mb-8">
          <div className="rounded-2xl bg-gradient-to-r from-baby-blue to-baby-green p-6 text-white">
            <h1 className="text-3xl font-bold mb-2">早上好，陛下！👑</h1>
            <p className="text-baby-blue-100 mb-4">今天是2026年2月7日，记录宝宝成长的每一天</p>
            <div className="flex gap-4">
              <Button variant="secondary" size="lg" className="bg-white/20 hover:bg-white/30">
                <Baby className="mr-2 h-5 w-5" />
                添加新记录
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                <Calendar className="mr-2 h-5 w-5" />
                查看日程
              </Button>
            </div>
          </div>
        </section>

        {/* 快速操作卡片 */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Heart className="mr-2 h-5 w-5 text-baby-green" />
                健康管理
              </CardTitle>
              <CardDescription>疫苗接种和健康记录</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">个待办提醒</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-baby-orange" />
                成长趋势
              </CardTitle>
              <CardDescription>身高体重发展曲线</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">+2.3</p>
              <p className="text-sm text-muted-foreground">本月增长(cm)</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Users className="mr-2 h-5 w-5 text-baby-navy" />
                家庭协作
              </CardTitle>
              <CardDescription>家人共同记录成长</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-muted-foreground">位家庭成员</p>
            </CardContent>
          </Card>
        </section>

        {/* 主要内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：宝宝概览 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 宝宝列表 */}
            <Card>
              <CardHeader>
                <CardTitle>我的宝宝</CardTitle>
                <CardDescription>点击查看详情和记录成长</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: '小宝', age: '2岁3个月', gender: '男', lastRecord: '今天 08:30' },
                    { name: '二宝', age: '6个月', gender: '女', lastRecord: '昨天 15:20' },
                  ].map((baby, index) => (
                    <div key={index} className="flex items-center p-4 rounded-lg border hover:bg-gray-50 cursor-pointer">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-baby-blue/20 mr-4">
                        <Baby className="h-6 w-6 text-baby-blue" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{baby.name}</h3>
                          <span className="text-sm text-muted-foreground">{baby.lastRecord}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {baby.age} • {baby.gender}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        查看
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 成长数据图表 */}
            <Card>
              <CardHeader>
                <CardTitle>成长数据</CardTitle>
                <CardDescription>最近6个月的身高体重变化</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border rounded-lg bg-gray-50">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">成长图表组件待实现</p>
                    <p className="text-sm text-gray-400">使用Recharts库展示数据</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧：提醒和活动 */}
          <div className="space-y-6">
            {/* 健康提醒 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="mr-2 h-5 w-5" />
                  健康提醒
                </CardTitle>
                <CardDescription>需要关注的健康事项</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { title: '乙肝疫苗第三针', date: '2月10日', baby: '小宝', priority: 'high' },
                    { title: '6个月体检', date: '2月15日', baby: '二宝', priority: 'medium' },
                    { title: '身高体重测量', date: '每周日', baby: '全部', priority: 'low' },
                  ].map((reminder, index) => (
                    <div key={index} className="flex items-center p-3 rounded-lg border">
                      <div className={`h-2 w-2 rounded-full mr-3 ${
                        reminder.priority === 'high' ? 'bg-red-500' :
                        reminder.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1">
                        <p className="font-medium">{reminder.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {reminder.date} • {reminder.baby}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">标记</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 最近活动 */}
            <Card>
              <CardHeader>
                <CardTitle>最近活动</CardTitle>
                <CardDescription>家人的最新记录</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { user: '妈妈', action: '记录了小宝的身高', time: '2小时前', baby: '小宝' },
                    { user: '爸爸', action: '上传了二宝的照片', time: '4小时前', baby: '二宝' },
                    { user: '奶奶', action: '添加了喂养记录', time: '昨天', baby: '小宝' },
                  ].map((activity, index) => (
                    <div key={index} className="p-3 rounded-lg hover:bg-gray-50">
                      <div className="flex items-start">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-baby-green/20 mr-3">
                          <Users className="h-4 w-4 text-baby-green" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{activity.user}</p>
                          <p className="text-sm">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">
                            {activity.time} • {activity.baby}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 快速提示 */}
            <Card className="bg-baby-blue/5 border-baby-blue/20">
              <CardHeader>
                <CardTitle className="text-baby-navy">育儿小贴士</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-baby-navy/80">
                  6个月宝宝可以开始尝试辅食了，从单一食材开始，每次只添加一种新食物，观察3-5天看是否有过敏反应。
                </p>
                <Button variant="link" className="mt-2 p-0 h-auto text-baby-green">
                  查看更多建议 →
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* 移动端底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-white lg:hidden">
        <div className="grid grid-cols-5">
          {[
            { icon: '🏠', label: '首页', active: true },
            { icon: '👶', label: '宝宝' },
            { icon: '❤️', label: '健康' },
            { icon: '🎓', label: '教育' },
            { icon: '👤', label: '我的' },
          ].map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center py-3 ${
                item.active ? 'text-baby-blue' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}