import { Check } from 'lucide-react'
import { cartCopy } from '../../data/cart'
import { useCatalog } from '../../app/providers/catalog-context'
import type { CartNotice } from '../../features/cart/useCartStore'

type CartToastProps = {
  notice: CartNotice | null
}

export function CartToast({ notice }: CartToastProps) {
  const { products, status } = useCatalog()
  if (!notice) return null
  if (status !== 'ready') return null

  const product = products.find((item) => item.id === notice.productId)
  if (!product) return null

  return (
    <div className="cart-toast" key={notice.id} role="status">
      <Check aria-hidden="true" size={18} />
      <span>{cartCopy.addedToast(product.name)}</span>
    </div>
  )
}
