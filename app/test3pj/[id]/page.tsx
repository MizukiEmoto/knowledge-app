'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function TestPJDetailPage() {
  const params = useParams()
  const id = params.id

  return (
    <div>
      <Link
        href="/testpj"
        className="text-primary hover:underline mb-4 inline-block"
      >
        ← Back
      </Link>
      <h1 className="text-3xl font-bold text-foreground mb-4">
        TestPJ - Item {id}
      </h1>
      <div className="bg-card border border-border rounded-lg p-6">
        <p className="text-foreground">
          詳細ページです。Item {id} の情報がここに表示されます。
        </p>
      </div>
    </div>
  )
}
