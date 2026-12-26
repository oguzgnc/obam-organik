import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { checkoutCopy, freeShippingThreshold } from '../data/cart'
import { catalogCopy } from '../data/catalog'
import { site } from '../data/site'
import { useCatalog } from '../app/providers/catalog-context'
import { useCartStore } from '../features/cart/useCartStore'
import { formatPrice } from '../lib/formatPrice'
import { usePageMeta } from '../lib/usePageMeta'

export default function Checkout() {
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const { products, status, retry } = useCatalog()
  const [isSubmitted, setIsSubmitted] = useState(false)

  usePageMeta(`${checkoutCopy.title} | ${site.name}`, checkoutCopy.description)

  const availableItems = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId)
    return product ? [{ item, product }] : []
  })
  const subtotal = availableItems.reduce(
    (total, { item, product }) => total + product.price * item.quantity,
    0,
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearCart()
    setIsSubmitted(true)
  }

  if (status === 'loading') {
    return (
      <main aria-busy="true" className="checkout-message">
        <p className="section-eyebrow">{checkoutCopy.eyebrow}</p>
        <p>{checkoutCopy.catalogLoading}</p>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="checkout-message" role="alert">
        <p className="section-eyebrow">{checkoutCopy.eyebrow}</p>
        <h1>{checkoutCopy.catalogError}</h1>
        <button className="button button--primary" onClick={retry} type="button">
          {catalogCopy.retryLabel}
        </button>
      </main>
    )
  }

  if (isSubmitted) {
    return (
      <main className="checkout-message">
        <p className="section-eyebrow">{site.name}</p>
        <h1>{checkoutCopy.confirmationTitle}</h1>
        <p>{checkoutCopy.confirmationDescription}</p>
        <Link className="button button--primary" to="/">
          {checkoutCopy.confirmationAction}
        </Link>
      </main>
    )
  }

  if (availableItems.length === 0) {
    return (
      <main className="checkout-message">
        <p className="section-eyebrow">{checkoutCopy.eyebrow}</p>
        <h1>{checkoutCopy.emptyTitle}</h1>
        <p>{checkoutCopy.emptyDescription}</p>
        <Link className="button button--primary" to="/urunler">
          {checkoutCopy.shopAction}
        </Link>
      </main>
    )
  }

  const shippingIsFree = subtotal >= freeShippingThreshold

  return (
    <main className="checkout-page">
      <header className="checkout-heading">
        <p className="section-eyebrow">{checkoutCopy.eyebrow}</p>
        <h1>{checkoutCopy.title}</h1>
        <p>{checkoutCopy.description}</p>
      </header>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section aria-labelledby="delivery-heading">
            <h2 id="delivery-heading">{checkoutCopy.contactHeading}</h2>
            <div className="checkout-form__grid">
              <label className="form-field form-field--wide">
                <span>{checkoutCopy.fullName}</span>
                <input
                  autoComplete="name"
                  minLength={2}
                  name="fullName"
                  required
                  type="text"
                />
              </label>
              <label className="form-field">
                <span>{checkoutCopy.email}</span>
                <input
                  autoComplete="email"
                  name="email"
                  required
                  type="email"
                />
              </label>
              <label className="form-field">
                <span>{checkoutCopy.phone}</span>
                <input
                  autoComplete="tel"
                  maxLength={20}
                  minLength={10}
                  name="phone"
                  required
                  type="tel"
                />
              </label>
              <label className="form-field">
                <span>{checkoutCopy.city}</span>
                <input
                  autoComplete="address-level1"
                  name="city"
                  required
                  type="text"
                />
              </label>
              <label className="form-field">
                <span>{checkoutCopy.district}</span>
                <input
                  autoComplete="address-level2"
                  name="district"
                  required
                  type="text"
                />
              </label>
              <label className="form-field form-field--wide">
                <span>{checkoutCopy.address}</span>
                <textarea
                  autoComplete="street-address"
                  minLength={10}
                  name="address"
                  placeholder={checkoutCopy.addressPlaceholder}
                  required
                  rows={4}
                />
              </label>
            </div>
          </section>

          <section aria-labelledby="payment-heading" className="checkout-demo">
            <h2 id="payment-heading">{checkoutCopy.paymentHeading}</h2>
            <p>{checkoutCopy.paymentDescription}</p>
          </section>

          <p className="checkout-demo__notice">{checkoutCopy.demoNotice}</p>
          <button
            className="button button--primary checkout-form__submit"
            type="submit"
          >
            {checkoutCopy.finishAction}
          </button>
        </form>

        <aside aria-labelledby="order-summary-heading" className="order-summary">
          <h2 id="order-summary-heading">{checkoutCopy.orderHeading}</h2>
          <ul className="order-summary__items">
            {availableItems.map(({ item, product }) => (
              <li key={item.productId}>
                <span>
                  {product.name} <small>× {item.quantity}</small>
                </span>
                <strong>{formatPrice(product.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>
          <div className="order-summary__totals">
            <p>
              <span>{checkoutCopy.subtotal}</span>
              <strong>{formatPrice(subtotal)}</strong>
            </p>
            <p>
              <span>{checkoutCopy.shipping}</span>
              <strong>
                {shippingIsFree
                  ? checkoutCopy.shippingFree
                  : checkoutCopy.shippingCalculated}
              </strong>
            </p>
            <p className="order-summary__total">
              <span>{checkoutCopy.total}</span>
              <strong>{formatPrice(subtotal)}</strong>
            </p>
          </div>
          {!shippingIsFree && (
            <p className="order-summary__note">{checkoutCopy.shippingCalculated}</p>
          )}
        </aside>
      </div>
    </main>
  )
}
