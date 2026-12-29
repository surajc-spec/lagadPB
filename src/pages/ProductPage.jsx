// src/pages/ProductPage.jsx
import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { getProductBySlug, products } from '../data/products'
import useProductSelection from '../hooks/useProductSelection'
import NotFound from './NotFound'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  if (!product) return <NotFound />
  // key resets size/qty/photo state when you switch between products
  return <ProductDetail key={product.id} product={product} />
}

function ProductDetail({ product }) {
  const [photo, setPhoto] = useState(product.gallery[0])
  const s = useProductSelection(product)
  const other = products.find((p) => p.id !== product.id)

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <title>{`${product.name} | Lagad's Nutrition`}</title>
      <nav className="mb-6 text-sm text-muted">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{' '}
        /{' '}
        <Link to="/#shop" className="hover:text-ink">
          Shop
        </Link>{' '}
        / <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        {/* gallery */}
        <div>
          <img
            src={photo}
            alt={product.name}
            className="aspect-square w-full rounded-3xl bg-white object-contain shadow-sm"
          />
          <div className="mt-4 flex gap-3">
            {product.gallery.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setPhoto(g)}
                aria-label="Show photo"
                className={`h-20 w-20 overflow-hidden rounded-xl border-2 bg-white cursor-pointer ${
                  photo === g ? 'border-ink' : 'border-transparent'
                }`}
              >
                <img src={g} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* info */}
        <div className="space-y-5">
          <h1 className="font-heading text-4xl font-extrabold text-ink md:text-5xl">
            {product.name}
          </h1>
          <p className="text-lg text-muted">{product.description}</p>

          <div key={s.size} className="animate-[fadeIn_.2s]">
            <div className="flex items-center gap-3">
              <span className="font-heading text-4xl text-ink">
                {inr(s.current.price)}
              </span>
              {s.current.mrp && (
                <>
                  <s className="text-muted">MRP {inr(s.current.mrp)}</s>
                  <span className="rounded-full bg-green-100 px-2 text-sm text-green-800">
                    {s.discount}% off
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-muted">
              ₹{s.perHundred} / 100g · inclusive of all taxes
            </p>
            {s.savings > 0 && (
              <p className="text-green-700">
                Save {inr(s.savings)} vs 2 × 500g
              </p>
            )}
          </div>

          <div
            role="radiogroup"
            aria-label="Size"
            className="grid max-w-sm grid-cols-2 gap-3"
          >
            {Object.entries(product.sizes).map(([label, info]) => (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={s.size === label}
                onClick={() => s.setSize(label)}
                className={`rounded-xl border-2 py-3 cursor-pointer ${
                  s.size === label
                    ? 'border-ink bg-cream'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <span className="block font-medium">
                  {label}
                  {s.size === label && ' ✓'}
                </span>
                <span className="block text-sm text-muted">
                  {inr(info.price)}
                </span>
              </button>
            ))}
          </div>

          <div className="flex max-w-md gap-3">
            <div className="flex items-center gap-4 rounded-full border px-4">
              <button
                type="button"
                onClick={s.decrease}
                aria-label="Decrease"
                className="cursor-pointer"
              >
                −
              </button>
              <span>{s.qty}</span>
              <button
                type="button"
                onClick={s.increase}
                aria-label="Increase"
                className="cursor-pointer"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={s.addToCart}
              className="flex-1 rounded-full bg-brand-dark py-4 font-bold text-white hover:bg-ink cursor-pointer"
            >
              Add to Cart · {inr(s.total)}
            </button>
          </div>

          <ul className="grid grid-cols-2 gap-2 text-sm">
            {product.highlights.map((h) => (
              <li key={h} className="rounded-xl bg-cream px-3 py-2">
                ✓ {h}
              </li>
            ))}
          </ul>

          <ul className="space-y-1 text-sm text-muted">
            <li>🚚 Free delivery, 3–7 business days</li>
            <li>📅 12-month shelf life</li>
            <li>FSSAI Lic. No. 21526079002030</li>
          </ul>
          <p className="text-xs text-muted">*per 100g</p>
        </div>
      </div>

      {/* cross-sell */}
      <section className="mt-16 rounded-3xl bg-cream p-6 md:flex md:items-center md:gap-6">
        <img
          src={other.image}
          alt={other.name}
          className="mx-auto h-32 w-32 object-contain md:mx-0"
        />
        <div className="flex-1 text-center md:text-left">
          <p className="text-sm text-muted">Pairs well with</p>
          <h2 className="font-heading text-2xl text-ink">{other.name}</h2>
          <p className="text-muted">{other.tagline}</p>
        </div>
        <Link
          to={`/product/${other.slug}`}
          className="mt-4 inline-block rounded-full bg-ink px-6 py-3 font-bold text-white md:mt-0"
        >
          View
        </Link>
      </section>
    </main>
  )
}
