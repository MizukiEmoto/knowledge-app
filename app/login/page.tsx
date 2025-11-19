'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const formData = new FormData(e.currentTarget)
      const email = formData.get('email')
      const password = formData.get('password')

      // ダミー認証 - 実際の認証ロジックに置き換えてください
      if (email && password) {
        // ここで実際の認証ロジックを実装
        router.push('/dashboard')
      }
    } catch (err) {
      setError('ログインに失敗しました。もう一度お試しください。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(to bottom right, rgba(255,140,0,0.1), rgba(255,165,0,0.1))', backgroundColor: '#fafafa' }}
    >
      <div className="w-full max-w-md">
        <div className="rounded-lg shadow-lg p-8" style={{ backgroundColor: '#ffffff' }}>
          {/* ロゴ/タイトル */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#ff8c00' }}>ログイン</h1>
            <p style={{ color: '#666666' }}>アカウントにログインしてください</p>
          </div>

          {/* エラーメッセージ */}
          {error && (
            <div className="mb-6 p-4 rounded-md" style={{ backgroundColor: '#ffe6e6', borderLeft: '4px solid #ff4444' }}>
              <p className="text-sm" style={{ color: '#ff4444' }}>{error}</p>
            </div>
          )}

          {/* ログインフォーム */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* メールアドレス */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#333333' }}>
                メールアドレス
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                required
                className="w-full px-4 py-2 rounded-md focus:outline-none transition"
                style={{ 
                  backgroundColor: '#f5f5f5',
                  border: '1px solid #ddd',
                  color: '#333333',
                  focusOutline: 'none'
                }}
              />
            </div>

            {/* パスワード */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: '#333333' }}>
                パスワード
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="w-full px-4 py-2 rounded-md focus:outline-none transition"
                style={{ 
                  backgroundColor: '#f5f5f5',
                  border: '1px solid #ddd',
                  color: '#333333'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 font-semibold rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: '#ff8c00',
                color: '#ffffff'
              }}
            >
              {isLoading ? 'ログイン中...' : 'ログイン'}
            </button>
          </form>

          {/* サインアップリンク */}
          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: '#666666' }}>
              アカウントをお持ちでないですか？{' '}
              <Link 
                href="/signup" 
                className="font-semibold transition"
                style={{ color: '#ff8c00' }}
              >
                サインアップ
              </Link>
            </p>
          </div>

          {/* デモログイン */}
          <div className="mt-4 pt-4 text-center" style={{ borderTop: '1px solid #ddd' }}>
            <p className="text-xs mb-3" style={{ color: '#666666' }}>デモ用のログイン</p>
            <button
              type="button"
              onClick={() => {
                router.push('/dashboard')
              }}
              className="w-full py-2 px-4 font-semibold rounded-md transition"
              style={{ 
                backgroundColor: '#ffa500',
                color: '#ffffff'
              }}
            >
              デモで始める
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
