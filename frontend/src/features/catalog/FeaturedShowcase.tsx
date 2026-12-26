import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { catalogCopy } from '../../data/catalog'
import { homeExperience } from '../../data/experiences'
import { categories } from '../../data/home'
import { RevealSection } from '../../components/ui/RevealSection'
import { useCartStore } from '../cart/useCartStore'
import { useCatalog } from '../../app/providers/catalog-context'
import { ProductCard } from './ProductCard'
import { QuickViewModal } from './QuickViewModal'
import type { Product } from '../../types/product'

export function FeaturedShowcase() {
  const [activeCategory, setActiveCategory] = useState('')
  const [query, setQuery] = useState('')
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const addItem = useCartStore((state) => state.addItem)
  const { products, status, retry } = useCatalog()
  const content = homeExperience.featured

  const featuredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR')
    return products
      .filter((product) => product.featured)
      .filter((product) => !activeCategory || product.category === activeCategory)
      .filter((product) => {
        const categoryName =
          categories.find((category) => category.slug === product.category)
            ?.title ?? ''
        return [product.name, categoryName, product.description]
          .join(' ')
          .toLocaleLowerCase('tr-TR')
          .includes(normalizedQuery)
      })
      .slice(0, 8)
  }, [activeCategory, products, query])

  return (
    <RevealSection
      aria-labelledby="featured-heading"
      className="featured-section"
      id="onecikanlar"
    >
      <header className="experience-heading">
        <p className="section-eyebrow">{content.eyebrow}</p>
        <h2 id="featured-heading">{content.title}</h2>
        <p>{content.description}</p>
      </header>

      <div className="featured-controls">
        <div
          aria-label={content.categoryTabsLabel}
          className="featured-tabs"
          role="group"
        >
          <button
            aria-pressed={!activeCategory}
            className={!activeCategory ? 'is-active' : ''}
            onClick={() => setActiveCategory('')}
            type="button"
          >
            {content.allCategoriesLabel}
          </button>
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category.slug}
              className={activeCategory === category.slug ? 'is-active' : ''}
              key={category.slug}
              onClick={() => setActiveCategory(category.slug)}
              type="button"
            >
              {category.title}
            </button>
          ))}
        </div>
        <label className="featured-search">
          <Search aria-hidden="true" size={17} />
          <span className="visually-hidden">{content.searchLabel}</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder={content.searchPlaceholder}
            type="search"
            value={query}
          />
        </label>
      </div>

      {status === 'loading' ? (
        <p className="featured-empty" role="status">
          {catalogCopy.loadingLabel}
        </p>
      ) : status === 'error' ? (
        <div className="catalog-empty" role="alert">
          <h3>{catalogCopy.loadErrorTitle}</h3>
          <p>{catalogCopy.loadErrorDescription}</p>
          <button
            className="button button--primary"
            onClick={retry}
            type="button"
          >
            {catalogCopy.retryLabel}
          </button>
        </div>
      ) : featuredProducts.length ? (
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              onAddToCart={(item) => addItem(item.id)}
              onQuickView={setActiveProduct}
              product={product}
            />
          ))}
        </div>
      ) : (
        <p className="featured-empty" role="status">
          {content.emptyMessage}
        </p>
      )}

      <div className="featured-footer">
        <Link className="button button--outline" to="/urunler">
          {content.allProductsAction}
        </Link>
      </div>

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
    </RevealSection>
  )
}
