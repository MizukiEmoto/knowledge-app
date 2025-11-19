'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const projects = [
  { id: 'testpj', name: 'TestPJ', href: '/testpj' },
  { id: 'test2pj', name: 'Test2PJ', href: '/test2pj' },
  { id: 'test3pj', name: 'Test3PJ', href: '/test3pj' },
]

export default function Header() {
  const pathname = usePathname()
  const [activeProject, setActiveProject] = useState('')

  useEffect(() => {
    const activeProject = projects.find(project => pathname.startsWith(project.href))
    setActiveProject(activeProject ? activeProject.id : '')
  }, [pathname])

  const isActive = (href: string) => {
    return pathname.startsWith(href)
  }

  return (
    <header className="bg-gradient-to-r from-primary to-accent border-b border-border shadow-sm">
      <div className="flex">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={project.href}
            className={`px-6 py-4 font-semibold transition-all duration-200 border-b-2 ${
              isActive(project.href)
                ? 'border-primary-foreground text-primary-foreground bg-black/10'
                : 'border-transparent text-primary-foreground/70 hover:text-primary-foreground hover:bg-black/5'
            }`}
          >
            {project.name}
          </Link>
        ))}
      </div>
    </header>
  )
}
