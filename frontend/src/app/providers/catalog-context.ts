import { createContext, useContext } from 'react'
import type { Product } from '../../types/product'

export type CatalogStatus = 'loading' | 'ready' | 'error'

export type CatalogContextValue = {
  products: Product[]
  status: CatalogStatus
  retry: () => void
}

export const CatalogContext = createContext<CatalogContextValue | null>(null)

export function useCatalog() {
  const context = useContext(CatalogContext)
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider.')
  }
  return context
}
