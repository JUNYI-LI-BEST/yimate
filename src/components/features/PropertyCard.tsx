'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card } from '@/components/ui'
import { Badge } from '@/components/ui'
import { formatPrice } from '@/lib/utils'

interface PropertyCardProps {
  id: string
  title: string
  price: number
  city: string
  state?: string
  bedrooms: number
  bathrooms: number
  area?: number
  coverImage?: string
  tags?: string[]
  university?: string
  isFavorited?: boolean
  onToggleFavorite?: () => void
}

export function PropertyCard({
  id,
  title,
  price,
  city,
  state,
  bedrooms,
  bathrooms,
  area,
  coverImage,
  tags,
  university,
  isFavorited,
  onToggleFavorite,
}: PropertyCardProps) {
  return (
    <Link href={`/properties/${id}`}>
      <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-secondary-light-gray flex items-center justify-center">
              <svg className="w-12 h-12 text-secondary-medium-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
          )}
          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="absolute top-3 left-3 flex gap-2">
              {tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="primary" className="bg-primary-blue/90">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          {/* Favorite Button */}
          <button
            className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onToggleFavorite?.()
            }}
          >
            <svg
              className={`w-5 h-5 ${isFavorited ? 'text-accent-danger fill-current' : 'text-secondary-dark-gray'}`}
              fill={isFavorited ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-secondary-dark-gray group-hover:text-primary-blue transition-colors line-clamp-1">
              {title}
            </h3>
          </div>

          <p className="text-secondary-medium-gray text-sm mb-3">
            {city}{state && `, ${state}`}
          </p>

          {university && (
            <p className="text-secondary-medium-gray text-xs mb-3 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              </svg>
              {university}
            </p>
          )}

          <div className="flex items-center justify-between text-sm text-secondary-dark-gray">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {bedrooms}卧
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
                {bathrooms}卫
              </span>
              {area && (
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  {area}㎡
                </span>
              )}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-secondary-light-gray">
            <span className="text-xl font-bold text-primary-blue">
              {formatPrice(price)}
              <span className="text-sm font-normal text-secondary-medium-gray">/月</span>
            </span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
