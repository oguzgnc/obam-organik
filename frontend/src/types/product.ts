export type ProductBadge = 'Organik' | 'Glutensiz' | 'Vegan' | 'Şekersiz'

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  price: number
  unit: string
  badges: ProductBadge[]
  description: string
  ingredients: string[]
  storage: string
  image: string
  imageAlt: string
  featured: boolean
  coldChain: boolean
}
