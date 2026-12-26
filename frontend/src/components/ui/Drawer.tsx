import type { ReactNode, RefObject } from 'react'
import { Modal } from './Modal'

type DrawerProps = {
  title: string
  onClose: () => void
  children: ReactNode
  initialFocusRef?: RefObject<HTMLElement | null>
}

export function Drawer({
  title,
  onClose,
  children,
  initialFocusRef,
}: DrawerProps) {
  return (
    <Modal
      className="cart-drawer-modal"
      initialFocusRef={initialFocusRef}
      onClose={onClose}
      title={title}
    >
      {children}
    </Modal>
  )
}
