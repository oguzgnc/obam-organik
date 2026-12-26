import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type ArchCardProps = {
  title: string
  description: string
  href: string
  image: string
  imageAlt: string
  imagePosition: string
  actionLabel: string
}

export function ArchCard({
  title,
  description,
  href,
  image,
  imageAlt,
  imagePosition,
  actionLabel,
}: ArchCardProps) {
  return (
    <Link className="arch-card" to={href}>
      <div className="arch-card__media">
        <img
          alt={imageAlt}
          decoding="async"
          loading="lazy"
          src={image}
          style={{ objectPosition: imagePosition }}
        />
        <span className="arch-card__title">{title}</span>
        <span aria-hidden="true" className="arch-card__glow" />
      </div>
      <div className="arch-card__details">
        <p>{description}</p>
        <span className="arch-card__action">
          {actionLabel}
          <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
        </span>
      </div>
    </Link>
  )
}
