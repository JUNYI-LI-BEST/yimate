'use client'

import { useState } from 'react'
import { Card, Button, Input, Textarea } from '@/components/ui'

const FAQS = [
  {
    category: '租房指南',
    questions: [
      {
        question: '如何在 Yimate 找到合适的房源？',
        answer: '您可以通过搜索框输入大学名称、城市或地区来搜索房源。也可以使用筛选功能按房源类型、价格范围、卧室数量等条件进行筛选。',
      },
      {
        question: '租金是如何支付的？',
        answer: '租金支付方式由房东决定，常见的方式包括月付、季付或年付。具体支付方式和时间请与房东沟通确认。',
      },
      {
        question: '租房需要哪些材料？',
        answer: '通常需要提供护照、I-20/学生卡、银行流水等材料。具体要求因房东而异，请在联系房东时详细咨询。',
      },
      {
        question: '可以提前终止租约吗？',
        answer: '提前终止租约需遵守租约中的相关条款。建议在签订租约前仔细阅读合同细则。',
      },
    ],
  },
  {
    category: '发布指南',
    questions: [
      {
        question: '如何发布房源信息？',
        answer: '注册并登录后，点击"发布"按钮，填写房源详细信息包括标题、价格、地址、配套设施等，上传房源图片后即可发布。',
      },
      {
        question: '发布房源需要认证吗？',
        answer: '是的，为了保障平台安全性，发布房源需要进行实名认证。认证流程简单，只需提供相关证件即可。',
      },
      {
        question: '图片上传有限制吗？',
        answer: '建议上传 1-10 张图片，每张图片大小不超过 5MB，支持 JPG、PNG 格式。',
      },
    ],
  },
  {
    category: '账号安全',
    questions: [
      {
        question: '忘记密码怎么办？',
        answer: '在登录页面点击"忘记密码"，输入您的注册邮箱，系统会发送重置链接到您的邮箱。',
      },
      {
        question: '如何保护个人隐私？',
        answer: '平台会对用户敏感信息进行保护，仅显示必要的联系信息。建议在初次沟通时使用平台内置消息系统。',
      },
      {
        question: '如何举报虚假信息？',
        answer: '您可以通过房源详情页的"举报"按钮或联系客服进行举报，我们会及时处理。',
      },
    ],
  },
]

const GUIDES = [
  {
    title: '新生租房完全指南',
    description: '从找房到签约的全流程攻略',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: '美国租房术语大全',
    description: '了解常见租房术语避免踩坑',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
  },
  {
    title: '室友匹配技巧',
    description: '如何找到合适的合租室友',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: '租房注意事项',
    description: '签约前必须注意的关键点',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

export default function HelpPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [feedbackType, setFeedbackType] = useState('')
  const [feedbackContent, setFeedbackContent] = useState('')

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-secondary-dark-gray">
            帮助中心
          </h1>
          <p className="text-secondary-medium-gray mt-2">
            常见问题解答和使用指南
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GUIDES.map((guide) => (
                <div
                  key={guide.title}
                  className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="text-primary-blue mb-3">
                    {guide.icon}
                  </div>
                  <h3 className="font-semibold text-secondary-dark-gray text-sm">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-secondary-medium-gray mt-1">
                    {guide.description}
                  </p>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-6">
                常见问题
              </h2>

              {FAQS.map((category, categoryIndex) => (
                <div key={category.category} className="mb-6">
                  <h3 className="text-lg font-semibold text-secondary-dark-gray mb-4">
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.questions.map((faq, faqIndex) => {
                      const globalIndex = categoryIndex * 100 + faqIndex
                      return (
                        <div key={globalIndex} className="bg-white rounded-lg overflow-hidden">
                          <button
                            className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-secondary-off-white transition-colors"
                            onClick={() => setExpandedFaq(
                              expandedFaq === globalIndex ? null : globalIndex
                            )}
                          >
                            <span className="font-medium text-secondary-dark-gray">
                              {faq.question}
                            </span>
                            <svg
                              className={`w-5 h-5 text-secondary-medium-gray transition-transform ${
                                expandedFaq === globalIndex ? 'rotate-180' : ''
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {expandedFaq === globalIndex && (
                            <div className="px-4 pb-3 text-secondary-medium-gray text-sm">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="p-6">
              <h3 className="font-semibold text-secondary-dark-gray mb-4">
                联系我们
              </h3>
              <div className="space-y-3 text-sm text-secondary-medium-gray">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  support@yimate.com
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +1 (555) 123-4567
                </p>
              </div>
            </Card>

            {/* Feedback Form */}
            <Card className="p-6">
              <h3 className="font-semibold text-secondary-dark-gray mb-4">
                提交反馈
              </h3>
              <div className="space-y-4">
                <Input
                  placeholder="你的邮箱"
                  type="email"
                />
                <select
                  className="w-full px-4 py-2.5 border border-secondary-light-gray rounded-md"
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                >
                  <option value="">选择反馈类型</option>
                  <option value="bug">问题反馈</option>
                  <option value="suggestion">建议</option>
                  <option value="complaint">投诉</option>
                  <option value="other">其他</option>
                </select>
                <Textarea
                  placeholder="请详细描述你的问题或建议..."
                  value={feedbackContent}
                  onChange={(e) => setFeedbackContent(e.target.value)}
                  rows={4}
                />
                <Button className="w-full">
                  提交反馈
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
