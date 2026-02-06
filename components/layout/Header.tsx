import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Baby, Bell, Home, User } from 'lucide-react'

interface HeaderProps {
  title?: string
  showBack?: boolean
  showUser?: boolean
  showNotifications?: boolean
}

export function Header({ 
  title = '亲宝宝',
  showBack = false,
  showUser = true,
  showNotifications = true
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* 左侧：Logo和返回按钮 */}
        <div className="flex items-center gap-4">
          {showBack && (
            <Button variant="ghost" size="icon" className="mr-2">
              <span className="sr-only">返回</span>
              ←
            </Button>
          )}
          
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-baby-blue">
              <Baby className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-baby-navy">{title}</span>
          </Link>
        </div>

        {/* 中间：导航菜单 */}
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            href="/dashboard" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-2"
          >
            <Home className="h-4 w-4" />
            首页
          </Link>
          <Link 
            href="/babies" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            宝宝
          </Link>
          <Link 
            href="/health" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            健康
          </Link>
          <Link 
            href="/education" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            教育
          </Link>
          <Link 
            href="/settings" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            设置
          </Link>
        </nav>

        {/* 右侧：用户操作 */}
        <div className="flex items-center gap-2">
          {showNotifications && (
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                3
              </span>
              <span className="sr-only">通知</span>
            </Button>
          )}
          
          {showUser && (
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">用户菜单</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}