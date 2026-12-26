import { catalogCopy } from '../../data/catalog'
import { categories } from '../../data/home'

type FilterTabsProps = {
  activeCategory: string
  onChange: (category: string) => void
}

export function FilterTabs({ activeCategory, onChange }: FilterTabsProps) {
  return (
    <div
      aria-label={catalogCopy.categoryTabsLabel}
      className="filter-tabs"
      role="group"
    >
      <button
        aria-pressed={activeCategory === ''}
        className={activeCategory === '' ? 'filter-tabs__item is-active' : 'filter-tabs__item'}
        onClick={() => onChange('')}
        type="button"
      >
        {catalogCopy.allCategoriesLabel}
      </button>
      {categories.map((category) => (
        <button
          aria-pressed={activeCategory === category.slug}
          className={activeCategory === category.slug ? 'filter-tabs__item is-active' : 'filter-tabs__item'}
          key={category.slug}
          onClick={() => onChange(category.slug)}
          type="button"
        >
          {category.title}
        </button>
      ))}
    </div>
  )
}
