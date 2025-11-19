'use client'

import Link from 'next/link'

const menuItems = [
  { id: 1, label: 'Item 1' },
  { id: 2, label: 'Item 2' },
  { id: 3, label: 'Item 3' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-card">
      <nav className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-4 px-2">
          Menu
        </h3>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`#${item.id}`}
                className="block px-4 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
