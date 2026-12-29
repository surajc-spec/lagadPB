// src/context/CartContext.jsx
import { createContext, useContext, useEffect, useRef, useState } from 'react'

const CartContext = createContext()
const STORAGE_KEY = 'lagads-cart'

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  // save on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items])

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  const sameItem = (a, id, size) => a.id === id && a.size === size

  const addItem = (item) => {
    setItems((prev) => {
      const exists = prev.some((i) => sameItem(i, item.id, item.size))
      if (exists) {
        return prev.map((i) =>
          sameItem(i, item.id, item.size) ? { ...i, qty: i.qty + item.qty } : i
        )
      }
      return [...prev, item]
    })
    showToast(`${item.qty} × ${item.name} (${item.size}) added`)
  }

  const updateQty = (id, size, qty) => {
    setItems((prev) =>
      qty < 1
        ? prev.filter((i) => !sameItem(i, id, size))
        : prev.map((i) => (sameItem(i, id, size) ? { ...i, qty } : i))
    )
  }

  const removeItem = (id, size) =>
    setItems((prev) => prev.filter((i) => !sameItem(i, id, size)))

  const clearCart = () => setItems([])

  // derived values: never store these in state
  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        isOpen,
        setIsOpen,
        toast,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
