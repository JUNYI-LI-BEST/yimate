'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input, Card, Select } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { MOCK_UNIVERSITIES } from '@/lib/constants'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    university: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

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

    const { error } = await signUp(formData.email, formData.password, formData.fullName)

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      // Update university in profile after signup
      if (formData.university) {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          const universityName = MOCK_UNIVERSITIES.find(u => u.id === formData.university)?.nameCn
          await supabase
            .from('profiles')
            .update({ university: universityName })
            .eq('user_id', user.id)
        }
      }
      setSuccess(true)
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-secondary-off-white flex items-center justify-center py-12 px-4">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-accent-success/10 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-accent-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-2">
            注册成功！
          </h2>
          <p className="text-secondary-medium-gray mb-6">
            请查收邮箱 {formData.email} 中的验证邮件，点击链接完成验证。
          </p>
          <Link href="/login">
            <Button className="w-full">返回登录</Button>
          </Link>
        </Card>
      </div>
    )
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
