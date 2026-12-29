// src/components/CartDrawer.jsx
import { useEffect } from 'react'
import { Link } from 'react-router'
import { useCart } from '../context/CartContext'

const inr = (n) => '₹' + n.toLocaleString('en-IN')
const WHATSAPP_URL = import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/919999999999'

export default function CartDrawer() {
  const { items, count, subtotal, updateQty, removeItem, isOpen, setIsOpen } =
    useCart()
  const close = () => setIsOpen(false)

  // Esc closes, and the page behind can't scroll while it's open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const orderOnWhatsApp = () => {
    const lines = items.map(
      (i) => `• ${i.name} (${i.size}) × ${i.qty} = ${inr(i.price * i.qty)}`
    )
    const message = [
      "Hi Lagad's! I'd like to order:",
      ...lines,
      '',
      `Total: ${inr(subtotal)} (free delivery)`,
    ].join('\n')
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <>
      {/* dark backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#fffdf9] shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="font-heading text-2xl text-ink">
            Your Cart ({count})
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="text-2xl text-muted hover:text-ink cursor-pointer"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="text-muted">Your cart is empty.</p>
            <Link
              to="/#shop"
              onClick={close}
              className="rounded-full bg-brand px-6 py-3 font-bold text-ink"
            >
              Shop now
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-5">
              {items.map((i) => (
                <li key={`${i.id}-${i.size}`} className="flex gap-4 py-4">
                  <img
                    src={i.image}
                    alt={i.name}
                    className="h-20 w-20 rounded-xl bg-white object-contain"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-ink">{i.name}</p>
                    <p className="text-sm text-muted">
                      {i.size} · {inr(i.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center gap-3 rounded-full border px-3 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(i.id, i.size, i.qty - 1)}
                          aria-label="Decrease"
                          className="cursor-pointer"
                        >
                          −
                        </button>
                        <span>{i.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(i.id, i.size, i.qty + 1)}
                          aria-label="Increase"
                          className="cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(i.id, i.size)}
                        className="text-sm text-muted underline hover:text-brand-dark cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-bold text-ink">
                    {inr(i.price * i.qty)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t p-5">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{inr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery</span>
                <span className="text-green-700">Free</span>
              </div>
              <div className="flex justify-between font-heading text-xl text-ink">
                <span>Total</span>
                <span>{inr(subtotal)}</span>
              </div>
              <button
                type="button"
                onClick={orderOnWhatsApp}
                className="mt-2 w-full rounded-full bg-brand-dark py-3 font-bold text-white hover:bg-ink cursor-pointer"
              >
                Order on WhatsApp
              </button>
              <p className="text-center text-xs text-muted">
                Delivered in 3–7 business days
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
