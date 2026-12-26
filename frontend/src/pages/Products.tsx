import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { catalogCopy } from '../data/catalog'
import { categories } from '../data/home'
import { useCatalog } from '../app/providers/catalog-context'
import { FilterTabs } from '../features/catalog/FilterTabs'
import { ProductCard } from '../features/catalog/ProductCard'
import { QuickViewModal } from '../features/catalog/QuickViewModal'
import { useCartStore } from '../features/cart/useCartStore'
import { formatPrice } from '../lib/formatPrice'
import { usePageMeta } from '../lib/usePageMeta'
import { site } from '../data/site'
import type { Product } from '../types/product'

const maximumPrice = 600

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const addItem = useCartStore((state) => state.addItem)
  const { products, status, retry } = useCatalog()

  usePageMeta(`${catalogCopy.title} | ${site.name}`, catalogCopy.description)

  const rawCategory = searchParams.get('kategori') ?? ''
  const activeCategory = categories.some(
    (category) => category.slug === rawCategory,
  )
    ? rawCategory
    : ''
  const query = searchParams.get('q') ?? ''
  const rawBadge = searchParams.get('rozet') ?? ''
  const selectedBadge =
    catalogCopy.badgeOptions.find((option) => option.value === rawBadge)
      ?.value ?? ''
  const rawMaxPrice = Number(searchParams.get('max') ?? maximumPrice)
  const maxPrice = Number.isFinite(rawMaxPrice)
    ? Math.max(0, Math.min(maximumPrice, rawMaxPrice))
    : maximumPrice
  const sortBy = catalogCopy.sortOptions.some(
    (option) => option.value === searchParams.get('sirala'),
  )
    ? searchParams.get('sirala') ?? 'featured'
    : 'featured'

  const updateParameter = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams)
    if (value) nextParams.set(key, value)
    else nextParams.delete(key)
    setSearchParams(nextParams, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR')
    const result = products.filter((product) => {
      const categoryName =
        categories.find((category) => category.slug === product.category)
          ?.title ?? ''
      const searchText = [
        product.name,
        product.description,
        categoryName,
        ...product.ingredients,
        ...product.badges,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR')

      return (
        (!activeCategory || product.category === activeCategory) &&
        (!normalizedQuery || searchText.includes(normalizedQuery)) &&
        (!selectedBadge || product.badges.includes(selectedBadge)) &&
        product.price <= maxPrice
      )
    })

    return result.sort((first, second) => {
      if (sortBy === 'price-asc') return first.price - second.price
      if (sortBy === 'price-desc') return second.price - first.price
      if (sortBy === 'name') return first.name.localeCompare(second.name, 'tr-TR')
      return Number(second.featured) - Number(first.featured)
    })
  }, [activeCategory, maxPrice, products, query, selectedBadge, sortBy])

  if (status === 'loading') {
    return (
      <main aria-busy="true" className="page-loading">
        {catalogCopy.loadingLabel}
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="catalog-empty" role="alert">
        <h1>{catalogCopy.loadErrorTitle}</h1>
        <p>{catalogCopy.loadErrorDescription}</p>
        <button className="button button--primary" onClick={retry} type="button">
          {catalogCopy.retryLabel}
        </button>
      </main>
    )
  }

  return (
    <main className="products-page">
      <header className="products-heading">
        <p className="section-eyebrow">{catalogCopy.eyebrow}</p>
        <h1>{catalogCopy.title}</h1>
        <p>{catalogCopy.description}</p>
      </header>

      <section aria-label={catalogCopy.title} className="catalog">
        <FilterTabs
          activeCategory={activeCategory}
          onChange={(value) => updateParameter('kategori', value)}
        />

        <div className="catalog-controls">
          <label className="catalog-search">
            <Search aria-hidden="true" size={18} />
            <span className="visually-hidden">{catalogCopy.searchLabel}</span>
            <input
              onChange={(event) => updateParameter('q', event.target.value)}
              placeholder={catalogCopy.searchPlaceholder}
              type="search"
              value={query}
            />
          </label>

          <div className="catalog-filter-controls">
            <label className="catalog-select">
              <span>{catalogCopy.badgeLabel}</span>
              <select
                onChange={(event) => updateParameter('rozet', event.target.value)}
                value={selectedBadge}
              >
                <option value="">{catalogCopy.allBadgesLabel}</option>
                {catalogCopy.badgeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="catalog-price-filter">
              <span>
                {catalogCopy.priceLabel}
                <output>{formatPrice(maxPrice)}</output>
              </span>
              <input
                aria-label={catalogCopy.priceLabel}
                max={maximumPrice}
                min="0"
                onChange={(event) => updateParameter('max', event.target.value)}
                step="10"
                type="range"
                value={maxPrice}
              />
            </label>

            <label className="catalog-select catalog-select--sort">
              <span>{catalogCopy.sortLabel}</span>
              <select
                onChange={(event) => updateParameter('sirala', event.target.value)}
                value={sortBy}
              >
                {catalogCopy.sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="catalog-results">
          <p aria-live="polite">
            <SlidersHorizontal aria-hidden="true" size={16} />
            {filteredProducts.length} {catalogCopy.allProductsLabel}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                onAddToCart={(item) => addItem(item.id)}
                onQuickView={setActiveProduct}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <h2>{catalogCopy.emptyTitle}</h2>
            <p>{catalogCopy.emptyDescription}</p>
            <button
              className="button button--primary"
              onClick={() => setSearchParams({})}
              type="button"
            >
              {catalogCopy.clearFiltersLabel}
            </button>
          </div>
        )}
      </section>

      {activeProduct && (
        <QuickViewModal
          onAddToCart={() => {
            addItem(activeProduct.id)
            setActiveProduct(null)
          }}
          onClose={() => setActiveProduct(null)}
          product={activeProduct}
        />
      )}
    </main>
  )
}
