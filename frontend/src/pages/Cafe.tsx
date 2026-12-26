import { ArrowRight, Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafePage } from '../data/experiences'
import { catalogCopy } from '../data/catalog'
import { site } from '../data/site'
import { useCatalog } from '../app/providers/catalog-context'
import { formatPrice } from '../lib/formatPrice'
import { usePageMeta } from '../lib/usePageMeta'
import { VisitSection } from '../components/content/VisitSection'
import { RevealSection } from '../components/ui/RevealSection'

export default function Cafe() {
  const { products, retry, status } = useCatalog()
  usePageMeta(`${cafePage.title} | ${site.name}`, cafePage.description)

  return (
    <main className="experience-page cafe-page">
      <section aria-labelledby="cafe-heading" className="cafe-hero">
        <div className="cafe-hero__image">
          <img
            alt={cafePage.imageAlt}
            decoding="async"
            fetchPriority="high"
            src={cafePage.image}
          />
        </div>
        <div className="cafe-hero__copy">
          <p className="section-eyebrow">{cafePage.eyebrow}</p>
          <h1 id="cafe-heading">{cafePage.title}</h1>
          <p>{cafePage.description}</p>
          <Link className="button button--outline" to={cafePage.visitHref}>
            {cafePage.visitAction}
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>

      <RevealSection
        aria-labelledby="cafe-menu-heading"
        className="cafe-menu"
      >
        <header className="experience-heading">
          <p className="section-eyebrow">{cafePage.menuEyebrow}</p>
          <h2 id="cafe-menu-heading">{cafePage.menuTitle}</h2>
          <p>{cafePage.menuDescription}</p>
        </header>
        <div className="cafe-menu__grid">
          {cafePage.menu.map((item) => {
            const product = item.productSlug
              ? products.find((entry) => entry.slug === item.productSlug)
              : undefined
            return (
              <article className="cafe-menu-card" key={item.name}>
                <div className="cafe-menu-card__icon">
                  <Coffee aria-hidden="true" size={20} />
                </div>
                <div>
                  <p>{item.category}</p>
                  <h3>{item.name}</h3>
                  <span>{item.description}</span>
                </div>
                <div className="cafe-menu-card__action">
                  <strong>
                    {product
                      ? formatPrice(product.price)
                      : cafePage.menuPriceNote}
                  </strong>
                  {product && (
                    <Link
                      className="cafe-menu-card__link"
                      to={`/urun/${product.slug}`}
                    >
                      {cafePage.productAction}
                      <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        {status === 'error' && (
          <div className="catalog-empty" role="alert">
            <p>{catalogCopy.loadErrorDescription}</p>
            <button
              className="button button--primary"
              onClick={retry}
              type="button"
            >
              {catalogCopy.retryLabel}
            </button>
          </div>
        )}
      </RevealSection>
      <VisitSection compact />
    </main>
  )
}
