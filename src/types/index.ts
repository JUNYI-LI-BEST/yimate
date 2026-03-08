export interface Profile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  phone?: string
  university?: string
  bio?: string
  is_verified: boolean
  verification_status: 'pending' | 'verified' | 'rejected'
  created_at: string
  updated_at: string
}

export interface Property {
  id: string
  owner_id: string
  title: string
  description?: string
  property_type: 'entire' | 'room' | 'bed'
  price: number
  price_type: 'monthly' | 'weekly' | 'yearly'
  currency: string
  university: string
  university_id?: string
  address?: string
  city?: string
  state?: string
  zip_code?: string
  latitude?: number
  longitude?: number
  bedrooms: number
  bathrooms: number
  area_sqm?: number
  area_sqft?: number
  amenities?: string[]
  furnishing?: 'fully_furnished' | 'partially_furnished' | 'unfurnished'
  images?: string[]
  cover_image?: string
  status: 'draft' | 'active' | 'inactive' | 'rented'
  views: number
  favorites_count: number
  available_from?: string
  created_at: string
  updated_at: string
  owner?: Profile
}

export interface University {
  id: string
  name_cn: string
  name_en: string
  abbreviation?: string
  city?: string
  state?: string
  country: string
  latitude?: number
  longitude?: number
  student_count?: number
  property_count?: number
  logo_url?: string
  cover_image?: string
  is_featured: boolean
  created_at: string
}

export interface RoommateRequest {
  id: string
  user_id: string
  request_type: 'find_roommate' | 'find_room'
  gender_preference?: 'male' | 'female' | 'any'
  min_budget?: number
  max_budget?: number
  preferred_university?: string
  move_in_date?: string
  title: string
  description?: string
  lifestyle?: string[]
  status: 'active' | 'inactive' | 'matched'
  views: number
  created_at: string
  updated_at: string
  user?: Profile
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  message_type: 'text' | 'image' | 'system'
  is_read: boolean
  created_at: string
  sender?: Profile
}

export interface Conversation {
  id: string
  property_id?: string
  participant_ids: string[]
  last_message_at: string
  created_at: string
  property?: Property
  participants?: Profile[]
  last_message?: Message
}

export interface Favorite {
  id: string
  user_id: string
  property_id?: string
  roommate_request_id?: string
  created_at: string
  property?: Property
  roommate_request?: RoommateRequest
}

export interface Review {
  id: string
  property_id?: string
  reviewer_id: string
  reviewee_id: string
  rating: number
  comment?: string
  review_type: 'property' | 'landlord' | 'tenant'
  created_at: string
  reviewer?: Profile
  reviewee?: Profile
}
