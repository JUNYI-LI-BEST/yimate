'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input, Card } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'

export default function LoginPage() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await signIn(email, password)

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-secondary-off-white flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-12 h-12 bg-primary-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">Y</span>
            </div>
            <span className="text-2xl font-bold text-primary-blue">YIMATE</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-secondary-dark-gray">
            欢迎回来
          </h1>
          <p className="mt-2 text-secondary-medium-gray">
            登录你的账户
          </p>
        </div>

        {/* Login Form */}
        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-accent-danger text-sm rounded-md">
                {error}
              </div>
            )}

            <Input
              label="邮箱"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="密码"
              type="password"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-secondary-light-gray text-primary-blue focus:ring-primary-blue" />
                <span className="ml-2 text-sm text-secondary-medium-gray">记住我</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-primary-blue hover:underline">
                忘记密码？
              </Link>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? '登录中...' : '登录'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-secondary-medium-gray">
            还没有账户？{' '}
            <Link href="/register" className="text-primary-blue hover:underline font-medium">
              立即注册
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
