import { Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { visitContent } from '../../data/experiences'
import { RevealSection } from '../ui/RevealSection'

type VisitSectionProps = {
  compact?: boolean
  showAction?: boolean
}

export function VisitSection({
  compact = false,
  showAction = true,
}: VisitSectionProps) {
  const content = visitContent

  return (
    <RevealSection
      aria-labelledby="visit-heading"
      className={`visit-section${compact ? ' visit-section--compact' : ''}`}
      id="ziyaret"
    >
      <div className="visit-section__copy">
        <p className="section-eyebrow">{content.eyebrow}</p>
        <h2 id="visit-heading">{content.title}</h2>
        <p>{content.description}</p>
        <div className="visit-details">
          <div>
            <MapPin aria-hidden="true" size={18} />
            <span>
              <strong>{content.addressLabel}</strong>
              {site.address}
            </span>
          </div>
          <div>
            <Clock3 aria-hidden="true" size={18} />
            <span>
              <strong>{content.hoursLabel}</strong>
              {site.hours.map((item) => (
                <span className="visit-details__hours" key={item.days}>
                  {item.days}: {item.hours}
                </span>
              ))}
            </span>
          </div>
        </div>
        {showAction && (
          <Link className="button button--outline" to={content.href}>
            {content.action}
          </Link>
        )}
      </div>
      <div aria-label={content.mapLabel} className="visit-map" role="group">
        <div aria-hidden="true" className="visit-map__roads">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="visit-map__marker">
          <MapPin aria-hidden="true" size={21} />
          <strong>{site.name}</strong>
        </div>
        <p>{content.mapNote}</p>
      </div>
    </RevealSection>
  )
}
