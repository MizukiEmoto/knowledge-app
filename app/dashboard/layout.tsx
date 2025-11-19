'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Header from '@/components/header'
import ResizableSidebar from '@/components/resizable-sidebar'

const projects = [
  { id: 'testpj', name: 'TestPJ', href: '/testpj' },
  { id: 'test2pj', name: 'Test2PJ', href: '/test2pj' },
  { id: 'test3pj', name: 'Test3PJ', href: '/test3pj' },
]

const menuItems = [
  { id: 1, label: 'Item 1' },
  { id: 2, label: 'Item 2' },
  { id: 3, label: 'Item 3' },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const isActive = (href: string) => {
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ヘッダー */}
      <Header />

      <div className="flex flex-1 relative">
        <ResizableSidebar />

        {/* メインコンテンツ */}
        <main className="flex-1 p-8 bg-background overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
