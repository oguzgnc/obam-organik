import { Search } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Modal } from '../../components/ui/Modal'
import { catalogCopy } from '../../data/catalog'

type SearchOverlayProps = {
  onClose: () => void
}

export function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState(searchParams.get('q') ?? '')

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = query.trim()
    navigate(value ? `/urunler?q=${encodeURIComponent(value)}` : '/urunler')
    onClose()
  }

  return (
    <Modal
      className="search-modal"
      initialFocusRef={searchInputRef}
      onClose={onClose}
      title={catalogCopy.searchDialogTitle}
    >
      <form className="search-overlay" onSubmit={submitSearch}>
        <p>{catalogCopy.searchDialogDescription}</p>
        <label className="search-overlay__field">
          <Search aria-hidden="true" size={19} />
          <span className="visually-hidden">{catalogCopy.searchLabel}</span>
          <input
            autoFocus
            onChange={(event) => setQuery(event.target.value)}
            placeholder={catalogCopy.searchPlaceholder}
            ref={searchInputRef}
            type="search"
            value={query}
          />
        </label>
        <button className="button button--primary" type="submit">
          {catalogCopy.searchSubmitLabel}
        </button>
      </form>
    </Modal>
  )
}
