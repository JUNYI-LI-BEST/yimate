'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button, Input, Textarea, Card, Badge } from '@/components/ui'
import { PropertyCard } from '@/components/features'
import { formatPrice, formatDate } from '@/lib/utils'

// Mock property data
const MOCK_PROPERTY = {
  id: '1',
  title: 'UCLA 附近豪华公寓出租',
  description: `这是一套位于 UCLA 附近的豪华公寓，步行仅需 10 分钟即可到达校园。公寓设施齐全，装修精美，非常适合学生居住。

房屋位于安静的小区內，环境优美，安全性高。周边配套设施完善，有超市、餐厅、健身房等，生活便利。

房间采光良好，通风舒适。厨房设施齐全，可正常使用。卫生间干净整洁，配有洗衣机。`,
  propertyType: 'entire' as const,
  price: 1800,
  priceType: 'monthly' as const,
  currency: 'USD',
  university: 'UCLA',
  address: '10880 Wilshire Blvd, Los Angeles, CA 90024',
  city: 'Los Angeles',
  state: 'CA',
  zipCode: '90024',
  bedrooms: 2,
  bathrooms: 2,
  area: 85,
  amenities: ['空调', '暖气', '洗衣机', '烘干机', '厨房', '网络', '停车位', '健身房', '门禁', '电梯'],
  furnishing: 'fully_furnished' as const,
  images: [
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  ],
  coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
  views: 1234,
  favoritesCount: 56,
  availableFrom: '2026-04-01',
  createdAt: '2026-03-01',
  owner: {
    id: '1',
    name: '张明',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    responseRate: '95%',
    responseTime: '1小时内',
    isVerified: true,
  },
}

// Related properties
const RELATED_PROPERTIES = [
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

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)

  const property = MOCK_PROPERTY

  const furnishingLabel = {
    fully_furnished: '全套家具',
    partially_furnished: '部分家具',
    unfurnished: '无家具',
  }

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Image Gallery */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Main Image */}
            <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden">
              <Image
                src={property.images[selectedImage]}
                alt={property.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className={`relative h-44 rounded-xl overflow-hidden cursor-pointer transition-all ${
                    selectedImage === index + 1 ? 'ring-2 ring-primary-blue' : ''
                  }`}
                  onClick={() => setSelectedImage(index + 1)}
                >
                  <Image
                    src={image}
                    alt={`${property.title} ${index + 2}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title & Price */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-secondary-dark-gray mb-2">
                    {property.title}
                  </h1>
                  <p className="text-secondary-medium-gray flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.address}
                  </p>
                </div>
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorited ? 'bg-accent-danger text-white' : 'bg-secondary-light-gray text-secondary-dark-gray hover:bg-secondary-medium-gray hover:text-white'
                  }`}
                >
                  <svg className="w-6 h-6" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-bold text-primary-blue">
                  {formatPrice(property.price)}
                  <span className="text-base font-normal text-secondary-medium-gray">/月</span>
                </span>
                <Badge variant="primary">
                  {property.propertyType === 'entire' ? '整套出租' : property.propertyType === 'room' ? '单间出租' : '床位出租'}
                </Badge>
              </div>
            </Card>

            {/* Property Details */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-secondary-dark-gray mb-4">
                房屋详情
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-secondary-off-white rounded-lg">
                  <div className="text-2xl font-bold text-primary-blue">{property.bedrooms}</div>
                  <div className="text-sm text-secondary-medium-gray">卧室</div>
                </div>
                <div className="text-center p-4 bg-secondary-off-white rounded-lg">
                  <div className="text-2xl font-bold text-primary-blue">{property.bathrooms}</div>
                  <div className="text-sm text-secondary-medium-gray">卫生间</div>
                </div>
                <div className="text-center p-4 bg-secondary-off-white rounded-lg">
                  <div className="text-2xl font-bold text-primary-blue">{property.area}</div>
                  <div className="text-sm text-secondary-medium-gray">面积 (㎡)</div>
                </div>
                <div className="text-center p-4 bg-secondary-off-white rounded-lg">
                  <div className="text-2xl font-bold text-primary-blue">{property.area * 10.764}</div>
                  <div className="text-sm text-secondary-medium-gray">面积 (sqft)</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-secondary-light-gray">
                <p className="text-sm text-secondary-medium-gray">
                  装修: {property.furnishing && furnishingLabel[property.furnishing]}
                </p>
                <p className="text-sm text-secondary-medium-gray mt-1">
                  可入住时间: {property.availableFrom && formatDate(property.availableFrom)}
                </p>
              </div>
            </Card>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-secondary-dark-gray mb-4">
                房屋描述
              </h2>
              <div className="prose max-w-none text-secondary-dark-gray whitespace-pre-line">
                {property.description}
              </div>
            </Card>

            {/* Amenities */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-secondary-dark-gray mb-4">
                配套设施
              </h2>
              <div className="flex flex-wrap gap-3">
                {property.amenities.map((amenity) => (
                  <Badge key={amenity} variant="default" className="px-4 py-2">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Owner Card */}
            <Card className="p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-secondary-dark-gray mb-4">
                房东信息
              </h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={property.owner.avatar}
                    alt={property.owner.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-secondary-dark-gray">
                      {property.owner.name}
                    </h3>
                    {property.owner.isVerified && (
                      <Badge variant="success" className="text-xs">已认证</Badge>
                    )}
                  </div>
                  <p className="text-sm text-secondary-medium-gray">
                    回复率: {property.owner.responseRate}
                  </p>
                  <p className="text-sm text-secondary-medium-gray">
                    回复时间: {property.owner.responseTime}
                  </p>
                </div>
              </div>

              {!showContactForm ? (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setShowContactForm(true)}
                >
                  联系房东
                </Button>
              ) : (
                <div className="space-y-4">
                  <Input label="你的姓名" placeholder="请输入你的姓名" />
                  <Input label="邮箱" type="email" placeholder="your@email.com" />
                  <Input label="电话" type="tel" placeholder="你的电话号码" />
                  <Textarea
                    label="留言"
                    placeholder="我想咨询这套房源..."
                    rows={3}
                  />
                  <Button className="w-full">
                    发送消息
                  </Button>
                </div>
              )}
            </Card>

            {/* Stats */}
            <Card className="p-6">
              <div className="flex justify-between text-sm text-secondary-medium-gray">
                <span>浏览次数: {property.views}</span>
                <span>收藏次数: {property.favoritesCount}</span>
              </div>
              <p className="text-xs text-secondary-medium-gray mt-2">
                发布于 {property.createdAt && formatDate(property.createdAt)}
              </p>
            </Card>
          </div>
        </div>

        {/* Related Properties */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
            相关推荐
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RELATED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
