// src/hooks/useProductSelection.js
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function useProductSelection(product) {
  const [size, setSize] = useState('1kg')
  const [qty, setQty] = useState(1)
  const { addItem } = useCart()

  const current = product.sizes[size]
  const perHundred = ((current.price / current.grams) * 100).toFixed(1)
  const discount = current.mrp
    ? Math.round((1 - current.price / current.mrp) * 100)
    : 0
  const savings =
    size === '1kg' ? product.sizes['500g'].price * 2 - current.price : 0
  const total = current.price * qty

  const increase = () => setQty((q) => q + 1)
  const decrease = () => setQty((q) => Math.max(1, q - 1))
  const addToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      size,
      qty,
      price: current.price,
    })
    setQty(1)
  }

  return {
    size,
    setSize,
    qty,
    increase,
    decrease,
    current,
    perHundred,
    discount,
    savings,
    total,
    addToCart,
  }
}
