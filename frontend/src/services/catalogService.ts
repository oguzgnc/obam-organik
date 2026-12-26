import { products } from '../data/products'
import type { Product } from '../types/product'

export const catalogService = {
  async getProducts(): Promise<Product[]> {
    return products
  },
}
