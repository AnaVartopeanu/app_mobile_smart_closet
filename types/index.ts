export type PostType = 'donation' | 'sale'

export interface ClothingDetails {
  title: string
  brand?: string
  size?: string
  color?: string
  condition?: 'new' | 'like_new' | 'good' | 'worn'
  material?: string
  category?: string // ex: "jacket", "t-shirt"
  season?: 'spring' | 'summer' | 'autumn' | 'winter'
  price?: number // numai pentru sale
  notes?: string
}

export interface PostItem {
  id: string
  type: PostType
  images: string[]
  details: ClothingDetails
  createdAt: number
}

export interface OutfitIdea {
  id: string
  title: string
  items: string[]
  reason?: string
}