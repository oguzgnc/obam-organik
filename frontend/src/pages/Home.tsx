import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { homeExperience } from '../data/experiences'
import { CategoryShowcase } from '../features/categories/CategoryShowcase'
import { FeaturedShowcase } from '../features/catalog/FeaturedShowcase'
import { HeroSlider } from '../components/content/HeroSlider'
import { VisitSection } from '../components/content/VisitSection'
import { RevealSection } from '../components/ui/RevealSection'
import { homeContent } from '../data/home'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  const experience = homeExperience
  usePageMeta(`${homeContent.pageTitle} | ${site.name}`, homeContent.pageDescription)

  return (
    <>
      <main className="home-page">
        <HeroSlider />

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
