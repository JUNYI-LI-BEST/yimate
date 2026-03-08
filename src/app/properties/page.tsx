'use client'

import { useState } from 'react'
import { Button, Select, Input } from '@/components/ui'
import { PropertyCard } from '@/components/features'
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
  {
    id: '7',
    title: 'Harvard 查尔斯河畔公寓',
    price: 3000,
    city: 'Cambridge',
    state: 'MA',
    bedrooms: 2,
    bathrooms: 2,
    area: 90,
    university: 'Harvard',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    tags: ['河景'],
  },
  {
    id: '8',
    title: 'Columbia 曼哈顿上西区别墅',
    price: 3500,
    city: 'New York',
    state: 'NY',
    bedrooms: 4,
    bathrooms: 3,
    area: 180,
    university: 'Columbia',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    tags: ['豪华'],
  },
]

export default function PropertiesPage() {
  const [propertyType, setPropertyType] = useState('')
  const [university, setUniversity] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('created_at')
  const [bedrooms, setBedrooms] = useState('')

  const universityOptions = [
    { value: '', label: '所有大学' },
    ...MOCK_UNIVERSITIES.map((u) => ({ value: u.id, label: u.nameCn })),
  ]

  const bedroomOptions = [
    { value: '', label: '不限' },
    { value: '1', label: '1 室' },
    { value: '2', label: '2 室' },
    { value: '3', label: '3 室' },
    { value: '4', label: '4 室' },
    { value: '5+', label: '5 室以上' },
  ]

  const sortOptions = [
    { value: 'created_at', label: '最新发布' },
    { value: 'price_asc', label: '价格从低到高' },
    { value: 'price_desc', label: '价格从高到低' },
  ]

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-secondary-dark-gray">
            房源列表
          </h1>
          <p className="text-secondary-medium-gray mt-2">
            找到适合你的理想房源
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-secondary-light-gray sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            <div className="w-full sm:w-auto">
              <Select
                options={PROPERTY_TYPES}
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                placeholder="房源类型"
              />
            </div>
            <div className="w-full sm:w-auto">
              <Select
                options={universityOptions}
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="所在大学"
              />
            </div>
            <div className="w-full sm:w-auto">
              <Select
                options={bedroomOptions}
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                placeholder="卧室数"
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Input
                type="number"
                placeholder="最低价格"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-24"
              />
              <span className="text-secondary-medium-gray">-</span>
              <Input
                type="number"
                placeholder="最高价格"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-24"
              />
            </div>
            <div className="w-full sm:w-auto">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-secondary-medium-gray">
            共找到 <span className="font-semibold text-secondary-dark-gray">{MOCK_PROPERTIES.length}</span> 套房源
          </p>
        </div>

        {MOCK_PROPERTIES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-secondary-light-gray rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-secondary-medium-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-dark-gray mb-2">
              没有找到匹配的房源
            </h3>
            <p className="text-secondary-medium-gray mb-6">
              试试调整筛选条件或扩大搜索范围
            </p>
            <Button variant="outline" onClick={() => {
              setPropertyType('')
              setUniversity('')
              setMinPrice('')
              setMaxPrice('')
              setBedrooms('')
            }}>
              清除筛选条件
            </Button>
          </div>
        )}

        {/* Pagination */}
        {MOCK_PROPERTIES.length > 0 && (
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                上一页
              </Button>
              <Button variant="primary" size="sm">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <span className="px-2 text-secondary-medium-gray">...</span>
              <Button variant="outline" size="sm">
                10
              </Button>
              <Button variant="outline" size="sm">
                下一页
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
