import { Eye, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cartCopy } from '../../data/cart'
import { catalogCopy } from '../../data/catalog'
import { categories } from '../../data/home'
import { formatPrice } from '../../lib/formatPrice'
import type { Product } from '../../types/product'

type ProductCardProps = {
  product: Product
  onQuickView: (product: Product) => void
  onAddToCart: (product: Product) => void
}

export function ProductCard({
  product,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const categoryName =
    categories.find((category) => category.slug === product.category)?.title ??
    ''

  return (
    <article className="product-card">
      <button
        aria-label={`${catalogCopy.quickViewLabel}: ${product.name}`}
        className="product-card__image-button"
        onClick={() => onQuickView(product)}
        type="button"
      >
        <img alt={product.imageAlt} loading="lazy" src={product.image} />
        {product.featured && (
          <span className="product-card__featured">
            {catalogCopy.featuredLabel}
          </span>
        )}
        <span className="product-card__quick-icon">
          <Eye aria-hidden="true" size={17} />
        </span>
      </button>
      <div className="product-card__content">
        <p className="product-card__category">{categoryName}</p>
        <h2>
          <Link to={`/urun/${product.slug}`}>{product.name}</Link>
        </h2>
        <p className="product-card__unit">{product.unit}</p>
        {product.badges.length > 0 && (
          <ul
            aria-label={catalogCopy.productBadgesLabel}
            className="product-badges"
          >
            {product.badges.map((badge) => (
              <li
                className={`product-badge product-badge--${badge.toLocaleLowerCase('tr-TR').replaceAll('ı', 'i').replaceAll('ş', 's')}`}
                key={badge}
              >
                {badge}
              </li>
            ))}
          </ul>
        )}
        <div className="product-card__bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button
            aria-label={`${catalogCopy.quickViewLabel}: ${product.name}`}
            className="product-card__view"
            onClick={() => onQuickView(product)}
            type="button"
          >
            <span>{catalogCopy.quickViewLabel}</span>
            <Eye aria-hidden="true" size={16} />
          </button>
        </div>
        <button
          aria-label={`${cartCopy.addItem}: ${product.name}`}
          className="product-card__add"
          onClick={() => onAddToCart(product)}
          type="button"
        >
          {cartCopy.addItem}
          <ShoppingBag aria-hidden="true" size={15} />
        </button>
      </div>
    </article>
  )
}
