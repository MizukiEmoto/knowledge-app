'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function TestPJPage() {
  const items = [
    { id: 1, title: 'Test Item 1', description: 'This is test item 1' },
    { id: 2, title: 'Test Item 2', description: 'This is test item 2' },
    { id: 3, title: 'Test Item 3', description: 'This is test item 3' },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground mb-6">TestPJ</h1>
      <div className="grid gap-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/testpj/${item.id}`}
            className="p-4 border border-border rounded-lg bg-card hover:bg-accent/50 transition-colors cursor-pointer"
          >
            <h2 className="text-lg font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
