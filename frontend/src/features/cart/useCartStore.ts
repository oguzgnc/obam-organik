import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type CartItemState = {
  productId: string
  quantity: number
}

export type CartNotice = {
  id: number
  productId: string
}

type CartStore = {
  items: CartItemState[]
  notice: CartNotice | null
  addItem: (productId: string, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  clearNotice: (id: number) => void
}

let noticeSequence = 0

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      notice: null,
      addItem: (productId, quantity = 1) => {
        if (!Number.isInteger(quantity) || quantity < 1) {
          throw new RangeError('Cart quantity must be a positive integer.')
        }

        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === productId,
          )

          return {
            items: existingItem
              ? state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity: item.quantity + quantity }
                    : item,
                )
              : [...state.items, { productId, quantity }],
            notice: { id: ++noticeSequence, productId },
          }
        })
      },
      updateQuantity: (productId, quantity) => {
        if (!Number.isInteger(quantity)) {
          throw new RangeError('Cart quantity must be an integer.')
        }

        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity }
                    : item,
                ),
        }))
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),
      clearCart: () => set({ items: [], notice: null }),
      clearNotice: (id) =>
        set((state) => (state.notice?.id === id ? { notice: null } : state)),
    }),
    {
      name: 'obam-organik-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
