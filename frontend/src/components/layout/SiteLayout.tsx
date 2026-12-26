import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { CartToast } from '../ui/CartToast'
import { CartDrawer } from '../../features/cart/CartDrawer'
import { useCartStore } from '../../features/cart/useCartStore'
import { SearchOverlay } from '../../features/catalog/SearchOverlay'
import { AnnouncementBar } from './AnnouncementBar'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type SiteLayoutProps = {
  children: ReactNode
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  const notice = useCartStore((state) => state.notice)
  const clearNotice = useCartStore((state) => state.clearNotice)
  const cartCount = items.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    if (!notice) return

    const timeout = window.setTimeout(() => clearNotice(notice.id), 2600)
    return () => window.clearTimeout(timeout)
  }, [clearNotice, notice])

  return (
    <>
      <AnnouncementBar />
      <Navbar
        cartCount={cartCount}
        cartPulseId={notice?.id ?? null}
        onCartClick={() => {
          setIsSearchOpen(false)
          setIsCartOpen(true)
        }}
        onSearchClick={() => {
          setIsCartOpen(false)
          setIsSearchOpen(true)
        }}
      />
      {children}
      <Footer />
      {isCartOpen && (
        <CartDrawer
          onCheckout={() => setIsCartOpen(false)}
          onClose={() => setIsCartOpen(false)}
        />
      )}
      {isSearchOpen && (
        <SearchOverlay onClose={() => setIsSearchOpen(false)} />
      )}
      <CartToast notice={notice} />
    </>
  )
}
