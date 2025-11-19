'use client'

import Header from '@/components/header'
import ResizableSidebar from '@/components/resizable-sidebar'

export default function TestPJLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex flex-1 relative">
        <ResizableSidebar />

        <main className="flex-1 p-8 bg-background overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
