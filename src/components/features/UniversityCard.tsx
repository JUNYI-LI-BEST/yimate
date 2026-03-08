'use client'

import Link from 'next/link'
import Image from 'next/image'

interface UniversityCardProps {
  id: string
  name: string
  nameCn: string
  abbreviation?: string
  city: string
  state: string
  propertyCount?: number
  coverImage?: string
  logoUrl?: string
}

export function UniversityCard({
  id,
  name,
  nameCn,
  abbreviation,
  city,
  state,
  propertyCount,
  coverImage,
  logoUrl,
}: UniversityCardProps) {
  return (
    <Link href={`/properties?university=${id}`}>
      <div className="group relative h-64 rounded-xl overflow-hidden cursor-pointer">
        {/* Background Image */}
        {coverImage ? (
          <Image
            src={coverImage}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-blue to-primary-dark group-hover:scale-105 transition-transform duration-500" />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
          {/* Logo */}
          {logoUrl ? (
            <div className="absolute top-4 left-4 w-12 h-12 rounded-lg overflow-hidden bg-white">
              <Image src={logoUrl} alt={abbreviation || ''} fill className="object-cover" />
            </div>
          ) : (
            <div className="absolute top-4 left-4 w-12 h-12 rounded-lg bg-primary-blue/80 flex items-center justify-center">
              <span className="text-white font-bold">{abbreviation?.slice(0, 2) || 'UN'}</span>
            </div>
          )}

          {/* Info */}
          <div>
            <h3 className="font-bold text-lg group-hover:text-accent-gold transition-colors">
              {nameCn}
            </h3>
            <p className="text-sm text-gray-300">{name}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-300">
                {city}, {state}
              </span>
              {propertyCount && (
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                  {propertyCount} 套房源
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
