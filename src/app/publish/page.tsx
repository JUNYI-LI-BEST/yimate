'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input, Select, Textarea, Card } from '@/components/ui'
import { MOCK_UNIVERSITIES, PROPERTY_TYPES, AMENITIES, FURNISHING_OPTIONS } from '@/lib/constants'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

export default function PublishPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    propertyType: '',
    price: '',
    university: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    furnishing: '',
    description: '',
  })
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [authLoading, user, router])

  const bedroomOptions = [
    { value: '', label: '选择卧室数' },
    ...Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: `${i + 1} 室` })),
  ]

  const bathroomOptions = [
    { value: '', label: '选择浴室数' },
    { value: '1', label: '1 卫' },
    { value: '1.5', label: '1.5 卫' },
    { value: '2', label: '2 卫' },
    { value: '2.5', label: '2.5 卫' },
    { value: '3', label: '3 卫' },
    { value: '3.5', label: '3.5 卫' },
    { value: '4', label: '4 卫' },
  ]

  if (authLoading) {
    return (
      <div className="min-h-screen bg-secondary-off-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return null

  const universityOptions = [
    { value: '', label: '选择大学' },
    ...MOCK_UNIVERSITIES.map((u) => ({ value: u.id, label: u.nameCn })),
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      router.push('/login')
      return
    }

    setLoading(true)

    const universityName = MOCK_UNIVERSITIES.find(u => u.id === formData.university)?.nameCn

    const { error } = await supabase.from('properties').insert({
      owner_id: user.id,
      title: formData.title,
      property_type: formData.propertyType,
      price: parseFloat(formData.price),
      university: universityName || formData.university,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip_code: formData.zipCode,
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseFloat(formData.bathrooms),
      area_sqm: formData.area ? parseFloat(formData.area) : null,
      furnishing: formData.furnishing,
      description: formData.description,
      amenities: selectedAmenities,
      status: 'active',
    })

    setLoading(false)

    if (error) {
      alert('发布失败: ' + error.message)
    } else {
      alert('房源发布成功！')
      router.push('/dashboard?tab=properties')
    }
  }

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-secondary-dark-gray">
            发布房源
          </h1>
          <p className="text-secondary-medium-gray mt-2">
            填写房源信息，让更多留学生找到你的房子
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit}>
          {/* Basic Info */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              基本信息
            </h2>
            <div className="space-y-6">
              <Input
                label="房源标题"
                name="title"
                placeholder="例如：UCLA 附近豪华公寓出租"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="房源类型"
                  name="propertyType"
                  options={PROPERTY_TYPES}
                  value={formData.propertyType}
                  onChange={handleChange}
                  placeholder="选择房源类型"
                  required
                />

                <Input
                  label="价格 (美元/月)"
                  name="price"
                  type="number"
                  placeholder="例如：1500"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="所在大学"
                  name="university"
                  options={universityOptions}
                  value={formData.university}
                  onChange={handleChange}
                  required
                />

                <Select
                  label="装修情况"
                  name="furnishing"
                  options={FURNISHING_OPTIONS}
                  value={formData.furnishing}
                  onChange={handleChange}
                  placeholder="选择装修情况"
                />
              </div>
            </div>
          </Card>

          {/* Location */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              位置信息
            </h2>
            <div className="space-y-6">
              <Input
                label="详细地址"
                name="address"
                placeholder="例如：10880 Wilshire Blvd"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input
                  label="城市"
                  name="city"
                  placeholder="例如：Los Angeles"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="州"
                  name="state"
                  placeholder="例如：CA"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="邮编"
                  name="zipCode"
                  placeholder="例如：90024"
                  value={formData.zipCode}
                  onChange={handleChange}
                />
              </div>
            </div>
          </Card>

          {/* Property Details */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              房屋详情
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Select
                label="卧室数"
                name="bedrooms"
                options={bedroomOptions}
                value={formData.bedrooms}
                onChange={handleChange}
                required
              />

              <Select
                label="浴室数"
                name="bathrooms"
                options={bathroomOptions}
                value={formData.bathrooms}
                onChange={handleChange}
                required
              />

              <Input
                label="面积 (平方米)"
                name="area"
                type="number"
                placeholder="例如：85"
                value={formData.area}
                onChange={handleChange}
              />
            </div>
          </Card>

          {/* Amenities */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              配套设施
            </h2>
            <div className="flex flex-wrap gap-3">
              {AMENITIES.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedAmenities.includes(amenity)
                      ? 'bg-primary-blue text-white'
                      : 'bg-secondary-light-gray text-secondary-dark-gray hover:bg-secondary-medium-gray hover:text-white'
                  }`}
                >
                  {amenity}
                </button>
              ))}
            </div>
          </Card>

          {/* Description */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              房屋描述
            </h2>
            <Textarea
              name="description"
              placeholder="详细描述你的房源，包括房屋情况、周边环境、交通便利程度等（20-2000字）"
              value={formData.description}
              onChange={handleChange}
              rows={6}
              required
            />
          </Card>

          {/* Images */}
          <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold text-secondary-dark-gray mb-6">
              上传图片
            </h2>
            <div className="border-2 border-dashed border-secondary-light-gray rounded-lg p-8 text-center">
              <svg className="w-12 h-12 mx-auto text-secondary-medium-gray mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-secondary-medium-gray mb-2">
                点击或拖拽图片到此处上传
              </p>
              <p className="text-sm text-secondary-medium-gray">
                支持 JPG、PNG 格式，大小不超过 5MB，最多 10 张
              </p>
            </div>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              取消
            </Button>
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? '发布中...' : '发布房源'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
