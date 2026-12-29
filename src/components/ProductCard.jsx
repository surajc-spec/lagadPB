// src/components/ProductCard.jsx
import { Link } from 'react-router'
import useProductSelection from '../hooks/useProductSelection'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

export default function ProductCard({ product }) {
  const {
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
  } = useProductSelection(product)

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-black/5 overflow-hidden">
      <Link to={`/product/${product.slug}`} className="block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-contain p-4 bg-white transition-transform duration-300 hover:scale-[1.03]"
        />
      </Link>
      <div className="p-5 space-y-3">
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="font-heading text-2xl font-bold text-ink hover:text-brand-dark transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-muted text-sm">{product.tagline}</p>

        <div key={size} className="animate-[fadeIn_.2s]">
          <div className="flex items-center gap-2">
            <span className="font-heading text-3xl font-extrabold text-ink">
              {inr(current.price)}
            </span>
            {current.mrp && (
              <>
                <s className="text-muted text-sm">MRP {inr(current.mrp)}</s>
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                  {discount}% off
                </span>
              </>
            )}
          </div>
          <p className="text-muted text-xs">₹{perHundred} / 100g</p>
          {savings > 0 && (
            <p className="text-green-700 text-sm font-medium">
              Save {inr(savings)} vs 2 × 500g
            </p>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label="Size"
          className="grid grid-cols-2 gap-2"
        >
          {Object.entries(product.sizes).map(([label, s]) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={size === label}
              onClick={() => setSize(label)}
              className={`rounded-xl border-2 py-2 text-sm transition cursor-pointer ${
                size === label
                  ? 'border-ink bg-cream'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <span className="block font-medium">
                {label}
                {size === label && ' ✓'}
              </span>
              <span className="block text-muted">{inr(s.price)}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="flex items-center rounded-full border border-gray-300 px-3 gap-3">
            <button
              type="button"
              onClick={decrease}
              aria-label="Decrease"
              className="cursor-pointer font-bold"
            >
              −
            </button>
            <span className="font-medium">{qty}</span>
            <button
              type="button"
              onClick={increase}
              aria-label="Increase"
              className="cursor-pointer font-bold"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={addToCart}
            className="flex-1 rounded-full bg-brand-dark py-3 font-medium text-white hover:bg-ink transition-colors cursor-pointer"
          >
            Add to Cart · {inr(total)}
          </button>
        </div>
      </div>
    </div>
  )
}
