import { X } from 'lucide-react'
import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { catalogCopy } from '../../data/catalog'

type ModalProps = {
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
  initialFocusRef?: RefObject<HTMLElement | null>
}

export function Modal({
  title,
  onClose,
  children,
  className = '',
  initialFocusRef,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    dialog.showModal()
    initialFocusRef?.current?.focus()
    return () => {
      if (dialog.open) dialog.close()
      previousFocusRef.current?.focus()
    }
  }, [initialFocusRef])

  return (
    <dialog
      aria-labelledby={titleId}
      className={`modal ${className}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose()
      }}
      ref={dialogRef}
    >
      <div className="modal__surface">
        <div className="modal__heading">
          <h2 id={titleId}>{title}</h2>
          <button
            aria-label={catalogCopy.closeLabel}
            className="modal__close"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
