'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button, Input, Select } from '@/components/ui'
import { PropertyCard, UniversityCard } from '@/components/features'
import { MOCK_UNIVERSITIES, PROPERTY_TYPES } from '@/lib/constants'

// Mock data for properties
const MOCK_PROPERTIES = [
  {
    id: '1',
    title: 'UCLA 附近豪华公寓出租',
    price: 1800,
    city: 'Los Angeles',
    state: 'CA',
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    university: 'UCLA',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
    tags: ['热门', '新上'],
  },
  {
    id: '2',
    title: 'USC 学生公寓单间出租',
    price: 1200,
    city: 'Los Angeles',
    state: 'CA',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    university: 'USC',
    coverImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    tags: ['可养宠物'],
  },
  {
    id: '3',
    title: 'Stanford 校园旁温馨小屋',
    price: 2500,
    city: 'Stanford',
    state: 'CA',
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    university: 'Stanford',
    coverImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    tags: ['限时优惠'],
  },
  {
    id: '4',
    title: 'NYU 布鲁克林房源推荐',
    price: 2200,
    city: 'New York',
    state: 'NY',
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    university: 'NYU',
    coverImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
    tags: ['地铁直达'],
  },
  {
    id: '5',
    title: 'MIT 剑桥市中心Studio',
    price: 2800,
    city: 'Cambridge',
    state: 'MA',
    bedrooms: 1,
    bathrooms: 1,
    area: 50,
    university: 'MIT',
    coverImage: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400',
    tags: ['精品'],
  },
  {
    id: '6',
    title: 'Berkeley 校外学生公寓',
    price: 1500,
    city: 'Berkeley',
    state: 'CA',
    bedrooms: 2,
    bathrooms: 1,
    area: 65,
    university: 'UCB',
    coverImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400',
    tags: ['性价比高'],
  },
]

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [propertyType, setPropertyType] = useState('')

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary-blue to-primary-light min-h-[600px] flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fadeIn">
              留学生租房与室友匹配平台
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto animate-fadeIn stagger-1">
              帮你找到理想的房源和志同道合的室友，让留学生活更轻松
            </p>

            {/* Search Box */}
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-4 animate-fadeIn stagger-2">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="搜索大学、城市或地区..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 text-lg border-0 focus:ring-0"
                  />
                </div>
                <div className="md:w-48">
                  <Select
                    options={[
                      { value: '', label: '所有类型' },
                      ...PROPERTY_TYPES,
                    ]}
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="h-12"
                  />
                </div>
                <Link href={`/properties?search=${searchQuery}&type=${propertyType}`}>
                  <Button size="lg" className="w-full md:w-auto h-12 px-8">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    搜索
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16 animate-fadeIn stagger-3">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">5000+</div>
                <div className="text-white/80 text-sm">房源信息</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">2000+</div>
                <div className="text-white/80 text-sm">活跃用户</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">50+</div>
                <div className="text-white/80 text-sm">合作大学</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* University Carousel */}
      <section className="py-16 bg-secondary-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary-dark-gray mb-3">
              热门大学
            </h2>
            <p className="text-secondary-medium-gray">
              选择你所在的大学，查找附近优质房源
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_UNIVERSITIES.slice(0, 4).map((university) => (
              <UniversityCard
                key={university.id}
                {...university}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/properties">
              <Button variant="outline" size="lg">
                查看更多大学
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-secondary-dark-gray mb-3">
                热门房源
              </h2>
              <p className="text-secondary-medium-gray">
                精选优质房源，总有一款适合你
              </p>
            </div>
            <Link href="/properties">
              <Button variant="ghost">
                查看全部
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PROPERTIES.map((property, index) => (
              <div
                key={property.id}
                className={`animate-fadeIn stagger-${index + 1}`}
                style={{ opacity: 0 }}
              >
                <PropertyCard {...property} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roommate Matching */}
      <section className="py-16 bg-secondary-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary-dark-gray mb-3">
              室友匹配
            </h2>
            <p className="text-secondary-medium-gray">
              找到志同道合的室友，合租更轻松
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {[
              { step: 1, title: '发布需求', desc: '填写你的租房或合租需求' },
              { step: 2, title: '智能匹配', desc: 'AI 为你推荐合适的房源或室友' },
              { step: 3, title: '在线沟通', desc: '与房东或室友直接交流' },
              { step: 4, title: '达成合作', desc: '轻松找到理想房源或室友' },
            ].map((item, index) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-blue rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="font-semibold text-lg text-secondary-dark-gray mb-2">
                  {item.title}
                </h3>
                <p className="text-secondary-medium-gray text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/roommates">
              <Button size="lg">
                寻找室友
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary-dark-gray mb-3">
              为什么选择 Yimate
            </h2>
            <p className="text-secondary-medium-gray">
              专为留学生打造的租房平台
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
                title: '信息聚合',
                desc: '整合分散的租房信息，一站式搜索',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: '智能匹配',
                desc: 'AI 帮你找到合适的室友和房源',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: '安全交易',
                desc: '实名认证和评价体系保障安全',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                ),
                title: '即时沟通',
                desc: '内置消息系统，沟通更便捷',
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center p-6 rounded-xl hover:bg-secondary-off-white transition-colors">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-blue/10 rounded-full flex items-center justify-center text-primary-blue">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg text-secondary-dark-gray mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary-medium-gray text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            准备好了吗？
          </h2>
          <p className="text-xl text-white/90 mb-8">
            立即开始你的租房之旅，找到理想的房源和室友
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/properties">
              <Button size="lg" className="bg-white text-primary-blue hover:bg-gray-100">
                浏览房源
              </Button>
            </Link>
            <Link href="/publish">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-blue">
                发布房源
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
