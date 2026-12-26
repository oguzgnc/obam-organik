import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { catalogService } from '../../services/catalogService'
import type { Product } from '../../types/product'
import {
  CatalogContext,
  type CatalogStatus,
} from './catalog-context'

type CatalogProviderProps = {
  children: ReactNode
}

export function CatalogProvider({ children }: CatalogProviderProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<CatalogStatus>('loading')
  const [requestNumber, setRequestNumber] = useState(0)

  useEffect(() => {
    let isCurrentRequest = true

    catalogService
      .getProducts()
      .then((catalogProducts) => {
        if (!isCurrentRequest) return
        setProducts(catalogProducts)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (!isCurrentRequest) return
        console.error('Catalog service failed to load products.', error)
        setStatus('error')
      })

    return () => {
      isCurrentRequest = false
    }
  }, [requestNumber])

  const retry = useCallback(
    () => {
      setStatus('loading')
      setRequestNumber((currentRequest) => currentRequest + 1)
    },
    [setStatus],
  )
  const value = useMemo(
    () => ({ products, status, retry }),
    [products, retry, status],
  )

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  )
}
