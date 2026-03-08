'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Button, Input, Textarea, Card, Badge } from '@/components/ui'
import { PropertyCard } from '@/components/features'
import { formatPrice, formatDate } from '@/lib/utils'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

interface Property {
  id: string
  title: string
  description: string
  property_type: string
  price: number
  university: string
  address: string
  city: string
  state: string
  zip_code: string
  bedrooms: number
  bathrooms: number
  area_sqm: number
  amenities: string[]
  furnishing: string
  cover_image: string
  status: string
  owner_id: string
  created_at: string
}

interface Profile {
  id: string
  full_name: string
  avatar_url: string
  university: string
}

export default function PropertyDetailPage() {
  const params = useParams()
  const { user } = useAuth()
  const [property, setProperty] = useState<Property | null>(null)
  const [owner, setOwner] = useState<Profile | null>(null)
  const [relatedProperties, setRelatedProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [images, setImages] = useState<string[]>([])

  const id = params?.id as string

  useEffect(() => {
    if (id) {
      fetchProperty()
      if (user) {
        checkFavorite()
      }
    }
  }, [id, user])

  const fetchProperty = async () => {
    const { data: propertyData, error } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching property:', error)
    }

    if (propertyData) {
      setProperty(propertyData)

      // Fetch owner profile (only if owner_id exists)
      if (propertyData.owner_id) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', propertyData.owner_id)
          .single()

        if (profileData) {
          setOwner(profileData)
        }
      }

      // Set images
      if (propertyData.cover_image) {
        setImages([propertyData.cover_image])
      } else {
        setImages([
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        ])
      }

      // Fetch related properties
      const { data: relatedData } = await supabase
        .from('properties')
        .select('*')
        .eq('status', 'active')
        .neq('id', id)
        .limit(3)

      if (relatedData) {
        setRelatedProperties(relatedData)
      }
    }
    setLoading(false)
  }

  const checkFavorite = async () => {
    if (!user || !id) return
    const { data } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', user.id)
      .eq('property_id', id)
      .single()

    if (data) {
      setIsFavorited(true)
    }
  }

  const handleToggleFavorite = async () => {
    if (!user) {
      alert('请先登录')
      return
    }

    if (isFavorited) {
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('property_id', id)
      setIsFavorited(false)
    } else {
      await supabase
        .from('favorites')
        .insert({ user_id: user.id, property_id: id })
      setIsFavorited(true)
    }
  }

  const furnishingLabel: Record<string, string> = {
    fully_furnished: '全套家具',
    partially_furnished: '部分家具',
    unfurnished: '无家具',
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary-off-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-secondary-off-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-4">房源不存在</h2>
          <Link href="/properties">
            <Button>返回房源列表</Button>
          </Link>
        </div>
      </div>
    )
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
                src={images[selectedImage] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'}
                alt={property.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 gap-4">
              {images.slice(1, 5).map((image, index) => (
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
                    {property.address}, {property.city}, {property.state} {property.zip_code}
                  </p>
                </div>
                <button
                  onClick={handleToggleFavorite}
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
                  {property.property_type === 'entire' ? '整套出租' : property.property_type === 'room' ? '单间出租' : '床位出租'}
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
                  <div className="text-2xl font-bold text-primary-blue">{property.area_sqm}</div>
                  <div className="text-sm text-secondary-medium-gray">面积 (㎡)</div>
                </div>
                <div className="text-center p-4 bg-secondary-off-white rounded-lg">
                  <div className="text-2xl font-bold text-primary-blue">{property.university}</div>
                  <div className="text-sm text-secondary-medium-gray">大学</div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-secondary-light-gray">
                <p className="text-sm text-secondary-medium-gray">
                  装修: {property.furnishing && furnishingLabel[property.furnishing]}
                </p>
                <p className="text-sm text-secondary-medium-gray mt-1">
                  发布时间: {formatDate(property.created_at)}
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
                {property.amenities && property.amenities.map((amenity: string) => (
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
                <div className="w-16 h-16 rounded-full bg-primary-blue flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {owner?.full_name?.charAt(0) || '房'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-dark-gray">
                    {owner?.full_name || '房东'}
                  </h3>
                  {owner?.university && (
                    <p className="text-sm text-secondary-medium-gray">
                      {owner.university}
                    </p>
                  )}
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

            {/* Back Button */}
            <Card className="p-6">
              <Link href="/properties">
                <Button variant="outline" className="w-full">
                  返回房源列表
                </Button>
              </Link>
            </Card>
          </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
              相关推荐
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProperties.map((p) => (
                <PropertyCard
                  key={p.id}
                  id={p.id}
                  title={p.title}
                  price={p.price}
                  city={p.city}
                  state={p.state}
                  bedrooms={p.bedrooms}
                  bathrooms={p.bathrooms}
                  area={p.area_sqm}
                  university={p.university}
                  coverImage={p.cover_image || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400'}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
