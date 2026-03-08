'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input, Card, Select } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { MOCK_UNIVERSITIES } from '@/lib/constants'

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
  cover_image: string
  created_at: string
  status: string
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, profile, loading: authLoading, updateProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [myProperties, setMyProperties] = useState<Property[]>([])
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    full_name: '',
    university: '',
    bio: '',
    phone: '',
  })

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [authLoading, user, router])

  useEffect(() => {
    if (user) {
      setProfileForm({
        full_name: profile?.full_name || '',
        university: profile?.university || '',
        bio: profile?.bio || '',
        phone: profile?.phone || '',
      })
      fetchMyProperties()
      fetchFavorites()
    }
  }, [user, profile])

  const fetchMyProperties = async () => {
    if (!user) return
    const { data } = await supabase
      .from('properties')
      .select('*')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })
    if (data) setMyProperties(data)
    setLoading(false)
  }

  const fetchFavorites = async () => {
    if (!user) return
    const { data: favData } = await supabase
      .from('favorites')
      .select('property_id')
      .eq('user_id', user.id)

    if (favData && favData.length > 0) {
      const propertyIds = favData.map(f => f.property_id)
      const { data } = await supabase
        .from('properties')
        .select('*')
        .in('id', propertyIds)
      if (data) setFavorites(data)
    }
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const { error } = await updateProfile(profileForm)
    if (!error) {
      setSuccessMessage('个人资料已更新')
      setTimeout(() => setSuccessMessage(''), 3000)
    }
    setSaving(false)
  }

  const handleDeleteProperty = async (id: string) => {
    if (!confirm('确定要删除这个房源吗？')) return
    await supabase.from('properties').delete().eq('id', id)
    setMyProperties(prev => prev.filter(p => p.id !== id))
  }

  const handleRemoveFavorite = async (propertyId: string) => {
    if (!user) return
    await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('property_id', propertyId)
    setFavorites(prev => prev.filter(p => p.id !== propertyId))
  }

  const universityOptions = [
    { value: '', label: '选择大学' },
    ...MOCK_UNIVERSITIES.map((u) => ({ value: u.nameCn, label: u.nameCn })),
  ]

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-secondary-off-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return null

  const tabs = [
    { id: 'profile', label: '个人资料', icon: '👤' },
    { id: 'properties', label: '我的房源', icon: '🏠' },
    { id: 'favorites', label: '我的收藏', icon: '❤️' },
  ]

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-secondary-dark-gray">用户中心</h1>
          <p className="text-secondary-medium-gray mt-2">管理你的个人信息和房源</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-64">
            <Card className="p-4">
              <div className="flex items-center space-x-4 mb-6 pb-4 border-b">
                <div className="w-16 h-16 rounded-full bg-primary-blue flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {profile?.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-secondary-dark-gray">{profile?.full_name || '用户'}</p>
                  <p className="text-sm text-secondary-medium-gray">{user.email}</p>
                </div>
              </div>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-blue text-white'
                        : 'text-secondary-dark-gray hover:bg-secondary-off-white'
                    }`}
                  >
                    <span className="mr-2">{tab.icon}</span>
                    {tab.label}
                    {tab.id === 'properties' && myProperties.length > 0 && (
                      <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                        {myProperties.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {successMessage && (
              <div className="mb-4 p-3 bg-green-50 text-accent-success text-sm rounded-md">
                {successMessage}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-secondary-dark-gray mb-6">编辑个人资料</h2>
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <Input
                    label="姓名"
                    value={profileForm.full_name}
                    onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                    placeholder="请输入你的姓名"
                  />
                  <Select
                    label="所在大学"
                    name="university"
                    options={universityOptions}
                    value={profileForm.university}
                    onChange={(e) => setProfileForm({ ...profileForm, university: e.target.value })}
                  />
                  <Input
                    label="电话"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    placeholder="请输入你的电话"
                  />
                  <div>
                    <label className="block text-sm font-medium text-secondary-dark-gray mb-2">
                      个人简介
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-secondary-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      rows={4}
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      placeholder="介绍一下你自己..."
                    />
                  </div>
                  <Button type="submit" disabled={saving}>
                    {saving ? '保存中...' : '保存修改'}
                  </Button>
                </form>
              </Card>
            )}

            {/* My Properties Tab */}
            {activeTab === 'properties' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-secondary-dark-gray">我的房源</h2>
                  <Link href="/publish">
                    <Button>发布新房源</Button>
                  </Link>
                </div>
                {myProperties.length === 0 ? (
                  <Card className="p-8 text-center">
                    <p className="text-secondary-medium-gray mb-4">你还没有发布任何房源</p>
                    <Link href="/publish">
                      <Button>发布你的第一个房源</Button>
                    </Link>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {myProperties.map((property) => (
                      <Card key={property.id} className="p-4">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="w-full md:w-48 h-32 bg-secondary-light-gray rounded-lg overflow-hidden">
                            {property.cover_image ? (
                              <img src={property.cover_image} alt={property.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-secondary-medium-gray">
                                无图片
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-secondary-dark-gray">{property.title}</h3>
                                <p className="text-sm text-secondary-medium-gray">
                                  {property.city}, {property.state}
                                </p>
                                <p className="text-primary-blue font-semibold mt-1">
                                  ${property.price}/月
                                </p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                property.status === 'active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {property.status === 'active' ? '已发布' : '已下架'}
                              </span>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Link href={`/properties/${property.id}`}>
                                <Button variant="outline" size="sm">查看</Button>
                              </Link>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteProperty(property.id)}
                                className="text-accent-danger"
                              >
                                删除
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div>
                <h2 className="text-xl font-semibold text-secondary-dark-gray mb-6">我的收藏</h2>
                {favorites.length === 0 ? (
                  <Card className="p-8 text-center">
                    <p className="text-secondary-medium-gray mb-4">你还没有收藏任何房源</p>
                    <Link href="/properties">
                      <Button>浏览房源</Button>
                    </Link>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {favorites.map((property) => (
                      <Card key={property.id} className="p-4">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="w-full md:w-48 h-32 bg-secondary-light-gray rounded-lg overflow-hidden">
                            {property.cover_image ? (
                              <img src={property.cover_image} alt={property.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-secondary-medium-gray">
                                无图片
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-secondary-dark-gray">{property.title}</h3>
                                <p className="text-sm text-secondary-medium-gray">
                                  {property.city}, {property.state}
                                </p>
                                <p className="text-primary-blue font-semibold mt-1">
                                  ${property.price}/月
                                </p>
                              </div>
                              <button
                                onClick={() => handleRemoveFavorite(property.id)}
                                className="text-accent-danger hover:bg-red-50 p-2 rounded-lg"
                              >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                              </button>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Link href={`/properties/${property.id}`}>
                                <Button variant="outline" size="sm">查看详情</Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
