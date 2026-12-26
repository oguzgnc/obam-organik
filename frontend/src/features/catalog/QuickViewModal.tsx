import { Check, PackageCheck } from 'lucide-react'
import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cartCopy } from '../../data/cart'
import { catalogCopy } from '../../data/catalog'
import { Modal } from '../../components/ui/Modal'
import { formatPrice } from '../../lib/formatPrice'
import type { Product } from '../../types/product'

type QuickViewModalProps = {
  product: Product
  onClose: () => void
  onAddToCart: () => void
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  return (
    <Modal
      className="quick-view-modal"
      onClose={onClose}
      title={product.name}
    >
      <div className="quick-view">
        <div className="quick-view__image">
          <img alt={product.imageAlt} src={product.image} />
        </div>
        <div className="quick-view__content">
          <p className="product-card__unit">{product.unit}</p>
          <p className="quick-view__description">{product.description}</p>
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
          <strong className="quick-view__price">
            {formatPrice(product.price)}
          </strong>

          <section
            aria-labelledby="product-info-heading"
            className="quick-view__info"
          >
            <h3 id="product-info-heading">{catalogCopy.productInfoLabel}</h3>
            <p>
              <span>{catalogCopy.ingredientsLabel}</span>
              {product.ingredients.join(', ')}
            </p>
            <p>
              <span>{catalogCopy.storageLabel}</span>
              {product.storage}
            </p>
          </section>
          <p className="quick-view__shipping">
            {product.coldChain ? (
              <PackageCheck aria-hidden="true" size={18} />
            ) : (
              <Check aria-hidden="true" size={18} />
            )}
            {product.coldChain
              ? catalogCopy.coldChainLabel
              : catalogCopy.noColdChainLabel}
          </p>
          <button
            className="button button--primary quick-view__add"
            onClick={onAddToCart}
            type="button"
          >
            {cartCopy.addItem}
            <ShoppingBag aria-hidden="true" size={16} />
          </button>
          <Link
            className="quick-view__detail-link"
            to={`/urun/${product.slug}`}
          >
            {catalogCopy.detailLinkLabel}
          </Link>
        </div>
      </div>
    </Modal>
  )
}
