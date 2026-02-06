import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '亲宝宝 - 婴幼儿成长记录与家庭健康管理',
  description: '记录宝宝成长每一刻，守护家庭健康每一天。专业的婴幼儿成长记录、健康管理和教育指导平台。',
  keywords: ['宝宝', '育儿', '成长记录', '健康管理', '婴幼儿', '家庭健康'],
  authors: [{ name: 'Daniel C' }],
  creator: 'Daniel C',
  publisher: '亲宝宝',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://qinbaobao.app',
    title: '亲宝宝 - 婴幼儿成长记录与家庭健康管理',
    description: '记录宝宝成长每一刻，守护家庭健康每一天',
    siteName: '亲宝宝',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '亲宝宝',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '亲宝宝 - 婴幼儿成长记录与家庭健康管理',
    description: '记录宝宝成长每一刻，守护家庭健康每一天',
    images: ['/og-image.png'],
    creator: '@dongcier',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // 添加网站验证代码
    // google: 'verification-code',
    // yandex: 'verification-code',
    // yahoo: 'verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
          type="image/png"
          sizes="180x180"
        />
        <link
          rel="icon"
          href="/favicon-32x32.png"
          type="image/png"
          sizes="32x32"
        />
        <link
          rel="icon"
          href="/favicon-16x16.png"
          type="image/png"
          sizes="16x16"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#8ECAE6" />
        
        {/* PWA配置 */}
        <meta name="application-name" content="亲宝宝" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="亲宝宝" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#8ECAE6" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        {/* 视口设置 */}
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover"
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        
        {/* 全局脚本 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // 防止iOS缩放
              (function() {
                var lastTouchEnd = 0;
                document.addEventListener('touchend', function(event) {
                  var now = (new Date()).getTime();
                  if (now - lastTouchEnd <= 300) {
                    event.preventDefault();
                  }
                  lastTouchEnd = now;
                }, false);
              })();
              
              // 服务Worker注册 (PWA)
              if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(registration) {
                      console.log('ServiceWorker registration successful');
                    },
                    function(err) {
                      console.log('ServiceWorker registration failed: ', err);
                    }
                  );
                });
              }
              
              // 错误监控
              window.addEventListener('error', function(event) {
                console.error('Global error:', event.error);
                // 这里可以发送错误到监控服务
              });
            `,
          }}
        />
      </body>
    </html>
  )
}