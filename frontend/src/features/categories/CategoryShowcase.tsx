import { categories, homeContent } from '../../data/home'
import { RevealSection } from '../../components/ui/RevealSection'
import { ArchCard } from './ArchCard'

export function CategoryShowcase() {
  const content = homeContent.categories

  return (
    <RevealSection
      aria-labelledby="categories-heading"
      className="category-section"
      id="kategoriler"
    >
      <div className="category-section__heading">
        <p className="section-eyebrow">{content.eyebrow}</p>
        <h2 id="categories-heading">{content.title}</h2>
        <p>{content.description}</p>
      </div>
      <div className="category-rail">
        {categories.map((category) => (
          <ArchCard
            actionLabel={content.actionLabel}
            description={category.description}
            href={category.href}
            image={category.image}
            imageAlt={category.imageAlt}
            imagePosition={category.imagePosition}
            key={category.slug}
            title={category.title}
          />
        ))}
      </div>
    </RevealSection>
  )
}
