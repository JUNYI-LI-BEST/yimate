'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button, Select, Input } from '@/components/ui'
import { PropertyCard } from '@/components/features'
import { MOCK_UNIVERSITIES, PROPERTY_TYPES } from '@/lib/constants'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

interface Property {
  id: string
  title: string
  property_type: string
  price: number
  city: string
  state: string
  bedrooms: number
  bathrooms: number
  area_sqm: number
  university: string
  address: string
  cover_image: string
  amenities: string[]
  created_at: string
  status: string
}

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<string[]>([])

  const [propertyType, setPropertyType] = useState(searchParams.get('type') || '')
  const [university, setUniversity] = useState(searchParams.get('university') || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '')
  const [sortBy, setSortBy] = useState('created_at')
  const [bedrooms, setBedrooms] = useState('')

  useEffect(() => {
    fetchProperties()
    if (user) {
      fetchFavorites()
    }
  }, [])

  useEffect(() => {
    fetchProperties()
  }, [propertyType, university, minPrice, maxPrice, sortBy, bedrooms])

  const fetchProperties = async () => {
    setLoading(true)
    let query = supabase
      .from('properties')
      .select('*')
      .eq('status', 'active')

    if (propertyType) {
      query = query.eq('property_type', propertyType)
    }

    if (university) {
      const universityName = MOCK_UNIVERSITIES.find(u => u.id === university)?.nameCn
      query = query.eq('university', universityName || university)
    }

    if (minPrice) {
      query = query.gte('price', parseFloat(minPrice))
    }

    if (maxPrice) {
      query = query.lte('price', parseFloat(maxPrice))
    }

    if (bedrooms) {
      if (bedrooms === '5+') {
        query = query.gte('bedrooms', 5)
      } else {
        query = query.eq('bedrooms', parseInt(bedrooms))
      }
    }

    if (sortBy === 'created_at') {
      query = query.order('created_at', { ascending: false })
    } else if (sortBy === 'price_asc') {
      query = query.order('price', { ascending: true })
    } else if (sortBy === 'price_desc') {
      query = query.order('price', { ascending: false })
    }

    const { data } = await query
    if (data) {
      setProperties(data)
    }
    setLoading(false)
  }

  const fetchFavorites = async () => {
    if (!user) return
    const { data } = await supabase
      .from('favorites')
      .select('property_id')
      .eq('user_id', user.id)
    if (data) {
      setFavorites(data.map(f => f.property_id))
    }
  }

  const handleToggleFavorite = async (propertyId: string) => {
    if (!user) {
      alert('请先登录')
      return
    }

    const isFavorited = favorites.includes(propertyId)

    if (isFavorited) {
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('property_id', propertyId)
      setFavorites(prev => prev.filter(id => id !== propertyId))
    } else {
      await supabase
        .from('favorites')
        .insert({ user_id: user.id, property_id: propertyId })
      setFavorites(prev => [...prev, propertyId])
    }
  }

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

  const clearFilters = () => {
    setPropertyType('')
    setUniversity('')
    setMinPrice('')
    setMaxPrice('')
    setBedrooms('')
  }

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
            共找到 <span className="font-semibold text-secondary-dark-gray">{properties.length}</span> 套房源
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-primary-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                price={property.price}
                city={property.city}
                state={property.state}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                area={property.area_sqm}
                university={property.university}
                coverImage={property.cover_image || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400'}
                isFavorited={favorites.includes(property.id)}
                onToggleFavorite={() => handleToggleFavorite(property.id)}
              />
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
            <Button variant="outline" onClick={clearFilters}>
              清除筛选条件
            </Button>
          </div>
        )}

        {/* Pagination - simplified */}
        {properties.length > 0 && (
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                上一页
              </Button>
              <Button variant="primary" size="sm">
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                下一页
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
