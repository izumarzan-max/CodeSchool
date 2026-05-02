import type { Metadata, Viewport } from 'next'
import { Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const lora = Lora({ 
  subsets: ["latin", "cyrillic"],
  variable: '--font-lora',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'CodeSchool | Бағдарламалауды үйрен',
  description: 'Python, C++ және C# тілдерін кәсіби деңгейде меңгеріңіз. CodeSchool - болашақты бізбен бірге кодтаңыз!',
  generator: 'v0.app',
  keywords: ['программирование', 'Python', 'C++', 'C#', 'обучение', 'курсы', 'IT', 'Казахстан'],
  authors: [{ name: 'Серікбай Ақбота & Өскенбай Інжумаржан' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#4a5d4a' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1419' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="kk" suppressHydrationWarning>
      <body className={`${lora.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
