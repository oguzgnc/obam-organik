import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { homeExperience } from '../data/experiences'
import { CategoryShowcase } from '../features/categories/CategoryShowcase'
import { FeaturedShowcase } from '../features/catalog/FeaturedShowcase'
import { VisitSection } from '../components/content/VisitSection'
import { RevealSection } from '../components/ui/RevealSection'
import { homeContent } from '../data/home'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  const hero = homeContent.hero
  const experience = homeExperience
  usePageMeta(`${homeContent.pageTitle} | ${site.name}`, homeContent.pageDescription)

  return (
    <>
      <main className="home-page">
        <section aria-labelledby="home-heading" className="home-hero" id="anasayfa">
          <div className="home-hero__copy">
            <p className="section-eyebrow">{hero.eyebrow}</p>
            <h1 id="home-heading">{hero.title}</h1>
            <p className="home-hero__description">{hero.description}</p>
            <div className="home-hero__actions">
              <Link
                className="button button--primary"
                to={hero.primaryAction.href}
              >
                {hero.primaryAction.label}
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link
                className="button button--outline"
                to={hero.secondaryAction.href}
              >
                {hero.secondaryAction.label}
              </Link>
            </div>
            <a className="home-hero__scroll" href="#kategoriler">
              <span>{hero.scrollAction}</span>
              <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>

          <figure className="home-hero__visual">
            <div className="home-hero__image-wrap">
              <img
                alt={hero.imageAlt}
                decoding="async"
                fetchPriority="high"
                src={hero.image}
              />
              <div aria-hidden="true" className="home-hero__image-shade" />
              <figcaption>{hero.imageCaption}</figcaption>
            </div>
            <span aria-hidden="true" className="home-hero__plinth" />
            <span aria-hidden="true" className="home-hero__lamp" />
          </figure>
        </section>

        <CategoryShowcase />

        <FeaturedShowcase />

        <RevealSection
          aria-labelledby="delicatessen-heading"
          className="delicatessen-section"
        >
          <div className="delicatessen-section__image">
            <img
              alt={experience.delicatessen.imageAlt}
              loading="lazy"
              src={experience.delicatessen.image}
            />
          </div>
          <div className="delicatessen-section__copy">
            <p className="section-eyebrow">{experience.delicatessen.eyebrow}</p>
            <h2 id="delicatessen-heading">{experience.delicatessen.title}</h2>
            <p>{experience.delicatessen.description}</p>
            <p className="delicatessen-section__note">
              {experience.delicatessen.note}
            </p>
            <Link
              className="button button--outline button--outline-light"
              to={experience.delicatessen.href}
            >
              {experience.delicatessen.action}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </RevealSection>

        <RevealSection
          aria-labelledby="home-cafe-heading"
          className="home-cafe"
        >
          <div className="home-cafe__copy">
            <p className="section-eyebrow">{experience.cafe.eyebrow}</p>
            <h2 id="home-cafe-heading">{experience.cafe.title}</h2>
            <p>{experience.cafe.description}</p>
            <Link className="button button--outline" to={experience.cafe.href}>
              {experience.cafe.action}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <img
            alt={experience.cafe.imageAlt}
            loading="lazy"
            src={experience.cafe.image}
          />
        </RevealSection>

        <RevealSection
          aria-labelledby="home-story-heading"
          className="home-story"
        >
          <img
            alt={experience.story.imageAlt}
            loading="lazy"
            src={experience.story.image}
          />
          <div>
            <p className="section-eyebrow">{experience.story.eyebrow}</p>
            <h2 id="home-story-heading">{experience.story.title}</h2>
            <p>{experience.story.description}</p>
            <div className="home-story__values">
              {experience.story.previewValues.map((value) => (
                <span key={value}>{value}</span>
              ))}
            </div>
            <Link className="text-link" to={experience.story.href}>
              {experience.story.action}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </RevealSection>

        <VisitSection />
      </main>
    </>
  )
}
