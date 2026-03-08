'use client'

import { useState } from 'react'
import { Card, Button, Input, Textarea, Select } from '@/components/ui'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const subjectOptions = [
    { value: '', label: '选择咨询类型' },
    { value: 'general', label: '一般咨询' },
    { value: 'property', label: '房源相关' },
    { value: 'account', label: '账户问题' },
    { value: 'business', label: '商务合作' },
    { value: 'feedback', label: '意见反馈' },
    { value: 'other', label: '其他' },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-secondary-dark-gray mb-4">
              联系我们
            </h1>
            <p className="text-xl text-secondary-medium-gray max-w-2xl mx-auto">
              有任何问题？我们随时为你服务
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-dark-gray mb-1">
                    邮箱
                  </h3>
                  <p className="text-secondary-medium-gray text-sm">
                    support@yimate.com
                  </p>
                  <p className="text-secondary-medium-gray text-sm">
                    business@yimate.com
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-dark-gray mb-1">
                    电话
                  </h3>
                  <p className="text-secondary-medium-gray text-sm">
                    +1 (555) 123-4567
                  </p>
                  <p className="text-secondary-medium-gray text-xs mt-1">
                    周一至周五 9:00-18:00 ( PST )
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-dark-gray mb-1">
                    地址
                  </h3>
                  <p className="text-secondary-medium-gray text-sm">
                    123 University Ave, Suite 456
                  </p>
                  <p className="text-secondary-medium-gray text-sm">
                    Los Angeles, CA 90024
                  </p>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-6">
              <h3 className="font-semibold text-secondary-dark-gray mb-4">
                关注我们
              </h3>
              <div className="flex gap-4">
                {[
                  { name: 'WeChat', icon: 'W' },
                  { name: 'Weibo', icon: 'S' },
                  { name: 'Xiaohongshu', icon: 'X' },
                ].map((social) => (
                  <button
                    key={social.name}
                    className="w-10 h-10 bg-primary-blue/10 rounded-full flex items-center justify-center hover:bg-primary-blue hover:text-white transition-colors"
                    title={social.name}
                  >
                    <span className="text-sm font-medium">{social.icon}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-accent-success/10 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-accent-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-dark-gray mb-2">
                    消息已发送！
                  </h3>
                  <p className="text-secondary-medium-gray mb-6">
                    感谢你的留言，我们会在 24 小时内回复你。
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    发送新消息
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
                    发送消息
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="你的姓名"
                        name="name"
                        placeholder="请输入你的姓名"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                      <Input
                        label="邮箱地址"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <Select
                      label="咨询主题"
                      name="subject"
                      options={subjectOptions}
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />

                    <Textarea
                      label="留言内容"
                      name="message"
                      placeholder="请详细描述你的问题或需求..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      required
                    />

                    <Button type="submit" size="lg" className="w-full md:w-auto">
                      发送消息
                    </Button>
                  </form>
                </>
              )}
            </Card>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="mt-12 text-center">
          <p className="text-secondary-medium-gray">
            了解更多常见问题？{' '}
            <a href="/help" className="text-primary-blue hover:underline">
              查看帮助中心
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
