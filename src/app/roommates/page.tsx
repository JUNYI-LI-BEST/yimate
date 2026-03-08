'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button, Select } from '@/components/ui'
import { RoommateCard } from '@/components/features'
import { MOCK_UNIVERSITIES, GENDER_OPTIONS } from '@/lib/constants'

// Mock roommate requests
const MOCK_ROOMMATES = [
  {
    id: '1',
    title: 'UCLA 研究生找室友',
    requestType: 'find_roommate' as const,
    genderPreference: 'female' as const,
    university: 'UCLA',
    minBudget: 1000,
    maxBudget: 1500,
    moveInDate: '2026-04-01',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    userName: '小李',
  },
  {
    id: '2',
    title: 'USC 本科生寻找合租',
    requestType: 'find_room' as const,
    genderPreference: 'any' as const,
    university: 'USC',
    minBudget: 800,
    maxBudget: 1200,
    moveInDate: '2026-05-01',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    userName: '张三',
  },
  {
    id: '3',
    title: 'Stanford CS 博士找室友',
    requestType: 'find_roommate' as const,
    genderPreference: 'male' as const,
    university: 'Stanford',
    minBudget: 1500,
    maxBudget: 2000,
    moveInDate: '2026-06-01',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    userName: '王五',
  },
  {
    id: '4',
    title: 'NYU 金融硕士求租',
    requestType: 'find_room' as const,
    genderPreference: 'female' as const,
    university: 'NYU',
    minBudget: 1500,
    maxBudget: 2500,
    moveInDate: '2026-04-15',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    userName: '小红',
  },
  {
    id: '5',
    title: 'MIT 物理系学生找室友',
    requestType: 'find_roommate' as const,
    genderPreference: 'any' as const,
    university: 'MIT',
    minBudget: 1200,
    maxBudget: 1800,
    moveInDate: '2026-09-01',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    userName: 'David',
  },
  {
    id: '6',
    title: 'Berkeley 研究生寻合租',
    requestType: 'find_room' as const,
    genderPreference: 'male' as const,
    university: 'UCB',
    minBudget: 900,
    maxBudget: 1400,
    moveInDate: '2026-05-15',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
    userName: '小陈',
  },
]

export default function RoommatesPage() {
  const [requestType, setRequestType] = useState('')
  const [genderPreference, setGenderPreference] = useState('')
  const [university, setUniversity] = useState('')

  const universityOptions = [
    { value: '', label: '所有大学' },
    ...MOCK_UNIVERSITIES.map((u) => ({ value: u.id, label: u.nameCn })),
  ]

  const requestTypeOptions = [
    { value: '', label: '所有类型' },
    { value: 'find_roommate', label: '找室友' },
    { value: 'find_room', label: '找房源' },
  ]

  const genderOptions = [
    { value: '', label: '性别不限' },
    ...GENDER_OPTIONS,
  ]

  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-secondary-dark-gray">
            室友匹配
          </h1>
          <p className="text-secondary-medium-gray mt-2">
            找到志同道合的室友，合租更轻松
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-secondary-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            <div className="w-full sm:w-auto">
              <Select
                options={requestTypeOptions}
                value={requestType}
                onChange={(e) => setRequestType(e.target.value)}
                placeholder="需求类型"
              />
            </div>
            <div className="w-full sm:w-auto">
              <Select
                options={genderOptions}
                value={genderPreference}
                onChange={(e) => setGenderPreference(e.target.value)}
                placeholder="性别偏好"
              />
            </div>
            <div className="w-full sm:w-auto">
              <Select
                options={universityOptions}
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="目标大学"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-secondary-medium-gray">
            共找到 <span className="font-semibold text-secondary-dark-gray">{MOCK_ROOMMATES.length}</span> 条信息
          </p>
          <Link href="/roommates/create">
            <Button>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              发布需求
            </Button>
          </Link>
        </div>

        {MOCK_ROOMMATES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_ROOMMATES.map((roommate) => (
              <RoommateCard key={roommate.id} {...roommate} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-secondary-light-gray rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-secondary-medium-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-secondary-dark-gray mb-2">
              暂无匹配信息
            </h3>
            <p className="text-secondary-medium-gray mb-6">
              试试调整筛选条件或发布你的需求
            </p>
            <Link href="/roommates/create">
              <Button>发布需求</Button>
            </Link>
          </div>
        )}

        {/* Pagination */}
        {MOCK_ROOMMATES.length > 0 && (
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
