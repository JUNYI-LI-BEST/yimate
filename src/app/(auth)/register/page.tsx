'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input, Card, Select } from '@/components/ui'
import { MOCK_UNIVERSITIES } from '@/lib/constants'

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    university: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const universityOptions = [
    { value: '', label: '选择所在大学' },
    ...MOCK_UNIVERSITIES.map((u) => ({ value: u.id, label: u.nameCn })),
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致')
      return
    }

    if (formData.password.length < 6) {
      setError('密码长度至少为 6 位')
      return
    }

    setLoading(true)

    // Simulate registration
    setTimeout(() => {
      setLoading(false)
      router.push('/')
    }, 1000)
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
            创建账户
          </h1>
          <p className="mt-2 text-secondary-medium-gray">
            加入 Yimate，开始你的租房之旅
          </p>
        </div>

        {/* Register Form */}
        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-50 text-accent-danger text-sm rounded-md">
                {error}
              </div>
            )}

            <Input
              label="姓名"
              name="fullName"
              placeholder="请输入你的姓名"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <Input
              label="邮箱"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Select
              label="所在大学"
              name="university"
              options={universityOptions}
              value={formData.university}
              onChange={handleChange}
              required
            />

            <Input
              label="密码"
              name="password"
              type="password"
              placeholder="至少 6 位"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Input
              label="确认密码"
              name="confirmPassword"
              type="password"
              placeholder="再次输入密码"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <div className="flex items-start">
              <input
                type="checkbox"
                required
                className="mt-1 rounded border-secondary-light-gray text-primary-blue focus:ring-primary-blue"
              />
              <span className="ml-2 text-sm text-secondary-medium-gray">
                我同意{' '}
                <Link href="/terms" className="text-primary-blue hover:underline">
                  服务条款
                </Link>
                {' '}和{' '}
                <Link href="/privacy" className="text-primary-blue hover:underline">
                  隐私政策
                </Link>
              </span>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? '注册中...' : '注册'}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-secondary-light-gray" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-secondary-medium-gray">或</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full mt-4"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              使用 Google 账号注册
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-secondary-medium-gray">
            已有账户？{' '}
            <Link href="/login" className="text-primary-blue hover:underline font-medium">
              立即登录
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
