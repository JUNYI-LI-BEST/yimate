'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card } from '@/components/ui'
import { Badge } from '@/components/ui'
import { formatDate } from '@/lib/utils'

interface RoommateCardProps {
  id: string
  title: string
  requestType: 'find_roommate' | 'find_room'
  genderPreference?: 'male' | 'female' | 'any'
  university?: string
  minBudget?: number
  maxBudget?: number
  moveInDate?: string
  avatar?: string
  userName?: string
}

export function RoommateCard({
  id,
  title,
  requestType,
  genderPreference,
  university,
  minBudget,
  maxBudget,
  moveInDate,
  avatar,
  userName,
}: RoommateCardProps) {
  const genderLabel = {
    male: '男生',
    female: '女生',
    any: '不限',
  }

  return (
    <Link href={`/roommates/${id}`}>
      <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start gap-4 mb-3">
            {/* Avatar */}
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-secondary-light-gray">
              {avatar ? (
                <Image src={avatar} alt={userName || '用户'} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-secondary-medium-gray">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg text-secondary-dark-gray group-hover:text-primary-blue transition-colors truncate">
                  {title}
                </h3>
                <Badge variant={requestType === 'find_roommate' ? 'primary' : 'success'}>
                  {requestType === 'find_roommate' ? '找室友' : '找房源'}
                </Badge>
              </div>

              {userName && (
                <p className="text-sm text-secondary-medium-gray">{userName}</p>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {genderPreference && (
              <Badge variant="default">{genderLabel[genderPreference]}</Badge>
            )}
            {university && (
              <Badge variant="default">{university}</Badge>
            )}
            {moveInDate && (
              <Badge variant="default">入住: {moveInDate}</Badge>
            )}
          </div>

          {/* Budget */}
          {(minBudget || maxBudget) && (
            <p className="text-sm text-secondary-dark-gray mb-3">
              预算: ${minBudget || '0'} - ${maxBudget || '不限'}/月
            </p>
          )}
        </div>
      </Card>
    </Link>
  )
}
