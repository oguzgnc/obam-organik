import { Link } from 'react-router-dom'
import { catalogCopy } from '../data/catalog'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta(catalogCopy.notFoundTitle, catalogCopy.notFoundDescription)

  return (
    <main className="not-found">
      <p className="section-eyebrow">{site.name}</p>
      <h1>{catalogCopy.notFoundTitle}</h1>
      <p>{catalogCopy.notFoundDescription}</p>
      <Link className="button button--primary" to="/">
        {catalogCopy.homeActionLabel}
      </Link>
    </main>
  )
}
