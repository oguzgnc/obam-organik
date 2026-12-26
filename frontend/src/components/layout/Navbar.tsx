import { useEffect, useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cartCopy } from '../../data/cart'
import { catalogCopy } from '../../data/catalog'
import { navigation } from '../../data/site'
import { Logo } from './Logo'

type NavbarProps = {
  onSearchClick: () => void
  onCartClick: () => void
  cartCount: number
  cartPulseId: number | null
}

export function Navbar({
  onSearchClick,
  onCartClick,
  cartCount,
  cartPulseId,
}: NavbarProps) {
  const [isCompact, setIsCompact] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const updateHeader = () => setIsCompact(window.scrollY > 24)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('keydown', closeOnEscape)
    updateHeader()

    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`site-header${isCompact ? ' site-header--compact' : ''}`}>
      <div className="site-header__inner">
        <Link
          aria-label="OBAM ORGANİK ana sayfa"
          className="site-header__brand"
          to="/"
          onClick={closeMenu}
        >
          <Logo className="site-header__logo" />
        </Link>

        <nav aria-label="Ana gezinme" className="desktop-nav">
          {navigation.map((item) =>
            item.href.includes('#') ? (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="site-header__actions">
          <button
            aria-label={catalogCopy.searchLabel}
            className="icon-button"
            onClick={onSearchClick}
            type="button"
          >
            <Search aria-hidden="true" size={19} strokeWidth={1.7} />
          </button>
          <button
            aria-label={cartCopy.cartButtonLabel(cartCount)}
            className="icon-button cart-button"
            onClick={onCartClick}
            type="button"
          >
            <ShoppingBag aria-hidden="true" size={19} strokeWidth={1.7} />
            <span
              className={`cart-button__count${cartPulseId === null ? '' : ' cart-button__count--pulse'}`}
              key={cartPulseId ?? 'idle'}
            >
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          </button>
          <button
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="icon-button menu-button"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" size={22} />
            ) : (
              <Menu aria-hidden="true" size={22} />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav aria-label="Mobil gezinme" className="mobile-nav">
          {navigation.map((item) =>
            item.href.includes('#') ? (
              <a href={item.href} key={item.label} onClick={closeMenu}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} onClick={closeMenu} to={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  )
}
