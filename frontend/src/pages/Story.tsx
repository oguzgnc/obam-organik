import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { storyPage } from '../data/experiences'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'
import { RevealSection } from '../components/ui/RevealSection'

export default function Story() {
  usePageMeta(`${storyPage.eyebrow} | ${site.name}`, storyPage.description)

  return (
    <main className="experience-page story-page">
      <section aria-labelledby="story-heading" className="story-intro">
        <div className="story-intro__copy">
          <p className="section-eyebrow">{storyPage.eyebrow}</p>
          <h1 id="story-heading">{storyPage.title}</h1>
          <p>{storyPage.introduction}</p>
          <p>{storyPage.body}</p>
          <Link className="button button--primary" to={storyPage.visitHref}>
            {storyPage.visitAction}
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
        <figure className="story-intro__image">
          <img alt={storyPage.imageAlt} loading="lazy" src={storyPage.image} />
          <figcaption>{site.name}</figcaption>
        </figure>
      </section>

      <RevealSection
        aria-labelledby="story-values-heading"
        className="story-values"
      >
        <header className="experience-heading">
          <p className="section-eyebrow">{storyPage.valuesEyebrow}</p>
          <h2 id="story-values-heading">{storyPage.valuesTitle}</h2>
        </header>
        <div className="story-values__grid">
          {storyPage.values.map((value, index) => (
            <article className="story-value" key={value.title}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </RevealSection>
    </main>
  )
}
