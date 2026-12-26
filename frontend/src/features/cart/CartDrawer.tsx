import { ShoppingBag, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Drawer } from '../../components/ui/Drawer'
import { cartCopy, freeShippingThreshold } from '../../data/cart'
import { catalogCopy } from '../../data/catalog'
import { formatPrice } from '../../lib/formatPrice'
import { useCartStore } from './useCartStore'
import { CartItem } from './CartItem'
import { useCatalog } from '../../app/providers/catalog-context'

type CartDrawerProps = {
  onClose: () => void
  onCheckout: () => void
}

export function CartDrawer({ onClose, onCheckout }: CartDrawerProps) {
  const navigate = useNavigate()
  const items = useCartStore((state) => state.items)
  const { products, status, retry } = useCatalog()
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const availableItems = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    return product ? [{ item, product }] : []
  })
  const subtotal = availableItems.reduce(
    (total, { item, product }) => total + product.price * item.quantity,
    0,
  )
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const shippingProgress = Math.min(
    100,
    (subtotal / freeShippingThreshold) * 100,
  )
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal,
  )

  const goToCheckout = () => {
    onCheckout()
    navigate('/odeme')
  }

  return (
    <Drawer onClose={onClose} title={cartCopy.cartTitle}>
      <div className="cart-drawer">
        <p className="cart-drawer__summary-line">
          {cartCopy.itemCount(itemCount)}
        </p>

        {status === 'ready' && itemCount > 0 && (
          <div className="shipping-progress">
            <p>
              {remainingForFreeShipping > 0
                ? cartCopy.freeShippingRemaining(
                    formatPrice(remainingForFreeShipping),
                  )
                : cartCopy.freeShippingReached}
            </p>
            <div
              aria-label={cartCopy.freeShippingProgress}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={Math.round(shippingProgress)}
              className="shipping-progress__track"
              role="progressbar"
            >
              <span style={{ width: `${shippingProgress}%` }} />
            </div>
          </div>
        )}

        {status === 'loading' ? (
          <p aria-live="polite" className="cart-empty">
            {cartCopy.catalogLoading}
          </p>
        ) : status === 'error' ? (
          <div className="cart-empty" role="alert">
            <p>{cartCopy.catalogError}</p>
            <button
              className="button button--primary"
              onClick={retry}
              type="button"
            >
              {catalogCopy.retryLabel}
            </button>
          </div>
        ) : itemCount === 0 ? (
          <div className="cart-empty">
            <ShoppingBag aria-hidden="true" size={34} strokeWidth={1.4} />
            <h3>{cartCopy.emptyTitle}</h3>
            <p>{cartCopy.emptyDescription}</p>
            <button
              className="button button--primary"
              onClick={() => {
                onClose()
                navigate('/urunler')
              }}
              type="button"
            >
              {cartCopy.shopAction}
            </button>
          </div>
        ) : (
          <>
            <ul aria-label={cartCopy.cartTitle} className="cart-drawer__items">
              {items.map((item) => {
                const product = products.find(
                  (entry) => entry.id === item.productId,
                )

                if (!product) {
                  return (
                    <li
                      className="cart-item cart-item--unavailable"
                      key={item.productId}
                    >
                      <p>{cartCopy.unavailableProduct}</p>
                      <button
                        aria-label={cartCopy.unavailableProductRemove}
                        className="cart-item__remove"
                        onClick={() => removeItem(item.productId)}
                        type="button"
                      >
                        <Trash2 aria-hidden="true" size={16} />
                      </button>
                    </li>
                  )
                }

                return (
                  <CartItem
                    key={item.productId}
                    onQuantityChange={(quantity) =>
                      updateQuantity(item.productId, quantity)
                    }
                    onRemove={() => removeItem(item.productId)}
                    product={product}
                    quantity={item.quantity}
                  />
                )
              })}
            </ul>
            <div className="cart-drawer__footer">
              <div>
                <span>{cartCopy.subtotal}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <button
                className="button button--primary cart-drawer__checkout"
                disabled={availableItems.length === 0}
                onClick={goToCheckout}
                type="button"
              >
                {cartCopy.checkoutAction}
              </button>
            </div>
          </>
        )}
      </div>
    </Drawer>
  )
}
