import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toast } = useCart()

  if (!toast) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-full bg-ink text-white px-5 py-3 text-sm font-medium shadow-lg animate-[fadeIn_.2s]">
      ✓ {toast}
    </div>
  )
}
