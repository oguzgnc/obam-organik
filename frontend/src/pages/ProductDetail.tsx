import { useState } from 'react'
import { ArrowLeft, Minus, PackageCheck, Plus, ShoppingBag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { catalogCopy } from '../data/catalog'
import { productDetailCopy } from '../data/experiences'
import { categories } from '../data/home'
import { site } from '../data/site'
import { useCatalog } from '../app/providers/catalog-context'
import { ProductCard } from '../features/catalog/ProductCard'
import { QuickViewModal } from '../features/catalog/QuickViewModal'
import { useCartStore } from '../features/cart/useCartStore'
import { formatPrice } from '../lib/formatPrice'
import { usePageMeta } from '../lib/usePageMeta'
import { RevealSection } from '../components/ui/RevealSection'
import type { Product } from '../types/product'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const { products, status, retry } = useCatalog()
  const product = products.find((entry) => entry.slug === slug)
  const [quantityState, setQuantityState] = useState({ slug, value: 1 })
  const quantity = quantityState.slug === slug ? quantityState.value : 1
  const setQuantity = (value: number) => setQuantityState({ slug, value })
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const addItem = useCartStore((state) => state.addItem)
  usePageMeta(
    product
      ? `${product.name} | ${site.name}`
      : status === 'ready'
        ? catalogCopy.notFoundTitle
        : `${catalogCopy.loadingLabel} | ${site.name}`,
    product?.description ?? catalogCopy.description,
  )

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

  if (!product) return <NotFound />

  const relatedProducts = products
    .filter(
      (entry) =>
        entry.id !== product.id && entry.category === product.category,
    )
    .slice(0, 4)
  const categoryName =
    categories.find((category) => category.slug === product.category)?.title ??
    ''

  return (
    <main className="product-detail-page">
      <nav
        aria-label={productDetailCopy.breadcrumbLabel}
        className="product-breadcrumb"
      >
        <Link to="/urunler">
          <ArrowLeft aria-hidden="true" size={15} />
          {productDetailCopy.productsLabel}
        </Link>
        <span aria-current="page">{product.name}</span>
      </nav>
      <article className="product-detail">
        <div className="product-detail__image">
          <img
            alt={product.imageAlt}
            decoding="async"
            fetchPriority="high"
            src={product.image}
          />
        </div>
        <div className="product-detail__content">
          <p className="section-eyebrow">{categoryName}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__unit">{product.unit}</p>
          <p className="product-detail__description">{product.description}</p>
          {product.badges.length > 0 && (
            <ul
              aria-label={catalogCopy.productBadgesLabel}
              className="product-badges"
            >
              {product.badges.map((badge) => (
                <li className="product-badge" key={badge}>
                  {badge}
                </li>
              ))}
            </ul>
          )}
          <strong className="product-detail__price">
            {formatPrice(product.price)}
          </strong>
          <div className="product-detail__purchase">
            <div
              aria-label={productDetailCopy.quantityLabel}
              className="quantity-control"
              role="group"
            >
              <button
                aria-label={productDetailCopy.decreaseQuantity}
                disabled={quantity <= 1}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                type="button"
              >
                <Minus aria-hidden="true" size={16} />
              </button>
              <input
                aria-label={productDetailCopy.quantityLabel}
                max={99}
                min={1}
                onChange={(event) => {
                  const next = Number(event.target.value)
                  setQuantity(Number.isInteger(next) ? Math.min(99, Math.max(1, next)) : 1)
                }}
                type="number"
                value={quantity}
              />
              <button
                aria-label={productDetailCopy.increaseQuantity}
                disabled={quantity >= 99}
                onClick={() => setQuantity(Math.min(99, quantity + 1))}
                type="button"
              >
                <Plus aria-hidden="true" size={16} />
              </button>
            </div>
            <button
              className="button button--primary"
              onClick={() => addItem(product.id, quantity)}
              type="button"
            >
              {catalogCopy.detailAddAction}
              <ShoppingBag aria-hidden="true" size={17} />
            </button>
          </div>
          <p className="product-detail__delivery">
            <PackageCheck aria-hidden="true" size={18} />
            {product.coldChain
              ? catalogCopy.coldChainLabel
              : catalogCopy.noColdChainLabel}
          </p>
          <section aria-labelledby="product-ingredients-heading">
            <h2 id="product-ingredients-heading">{catalogCopy.ingredientsLabel}</h2>
            <p>{product.ingredients.join(', ')}</p>
          </section>
          <section aria-labelledby="product-storage-heading">
            <h2 id="product-storage-heading">{catalogCopy.storageLabel}</h2>
            <p>{product.storage}</p>
          </section>
        </div>
      </article>

      {relatedProducts.length > 0 && (
        <RevealSection
          aria-labelledby="related-products-heading"
          className="related-products"
        >
          <header className="experience-heading">
            <p className="section-eyebrow">{catalogCopy.relatedEyebrow}</p>
            <h2 id="related-products-heading">{catalogCopy.relatedTitle}</h2>
          </header>
          <div className="product-grid">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                onAddToCart={(item) => addItem(item.id)}
                onQuickView={setQuickViewProduct}
                product={relatedProduct}
              />
            ))}
          </div>
        </RevealSection>
      )}
      {quickViewProduct && (
        <QuickViewModal
          onAddToCart={() => {
            addItem(quickViewProduct.id)
            setQuickViewProduct(null)
          }}
          onClose={() => setQuickViewProduct(null)}
          product={quickViewProduct}
        />
      )}
    </main>
  )
}
