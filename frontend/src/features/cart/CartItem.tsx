import { Minus, Plus, Trash2 } from 'lucide-react'
import { cartCopy } from '../../data/cart'
import { formatPrice } from '../../lib/formatPrice'
import type { Product } from '../../types/product'

type CartItemProps = {
  product: Product
  quantity: number
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export function CartItem({
  product,
  quantity,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  return (
    <li className="cart-item">
      <img alt={product.imageAlt} src={product.image} />
      <div className="cart-item__details">
        <h3>{product.name}</h3>
        <p>{product.unit}</p>
        <strong>{formatPrice(product.price * quantity)}</strong>
        <div className="cart-item__actions">
          <div
            aria-label={`${product.name} miktarı`}
            className="quantity-control"
            role="group"
          >
            <button
              aria-label={`${cartCopy.decreaseQuantity}: ${product.name}`}
              disabled={quantity <= 1}
              onClick={() => onQuantityChange(quantity - 1)}
              type="button"
            >
              <Minus aria-hidden="true" size={14} />
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              aria-label={`${cartCopy.increaseQuantity}: ${product.name}`}
              onClick={() => onQuantityChange(quantity + 1)}
              type="button"
            >
              <Plus aria-hidden="true" size={14} />
            </button>
          </div>
          <button
            aria-label={`${cartCopy.removeItem}: ${product.name}`}
            className="cart-item__remove"
            onClick={onRemove}
            type="button"
          >
            <Trash2 aria-hidden="true" size={16} />
          </button>
        </div>
      </div>
    </li>
  )
}
