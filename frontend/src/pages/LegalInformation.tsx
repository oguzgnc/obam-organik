import { Link, useLocation } from 'react-router-dom'
import { legalCopy, legalPages } from '../data/experiences'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

export default function LegalInformation() {
  const { pathname } = useLocation()
  const page = Object.entries(legalPages).find(
    ([slug]) => pathname === `/${slug}`,
  )?.[1]
  usePageMeta(
    `${page?.title ?? site.name} | ${site.name}`,
    page?.description ?? legalCopy.notice,
  )

  if (!page) return <NotFound />

  return (
    <main className="legal-page">
      <p className="section-eyebrow">{legalCopy.eyebrow}</p>
      <h1>{page.title}</h1>
      <p className="legal-page__notice">{legalCopy.notice}</p>
      <Link className="button button--primary" to="/iletisim">
        {legalCopy.action}
      </Link>
    </main>
  )
}
