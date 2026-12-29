// src/components/Hero.jsx
import { useState } from 'react'
import { Link } from 'react-router'
import { products } from '../data/products'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

// hero-only content per flavour, keyed by product id
const heroContent = {
  mawa: {
    cutout: '/images/mawa-cut.png',
    blob: 'bg-[#f7d79b]',
    heroSize: '500g',
    eyebrow: 'Bestseller',
    title: 'Mithai taste.',
    highlight: 'Gym-level protein.',
    sub: 'Creamy peanut butter with the flavour of mawa and malai. 79% roasted peanuts, zero palm oil. Made in Pune.',
  },
  choco: {
    cutout: '/images/choco-cut.png',
    blob: 'bg-[#e9c3a0]',
    heroSize: '1kg',
    eyebrow: 'Fan favourite',
    title: 'Crunchy chocolate.',
    highlight: 'Serious protein.',
    sub: 'Dark chocolate peanut butter with a crispy crunch. 79% roasted peanuts, zero palm oil. Made in Pune.',
  },
}

const badges = [
  { label: 'No palm oil', icon: 'M12 2C7 8 5 12 5 15a7 7 0 0 0 14 0c0-3-2-7-7-13z' },
  { label: 'No preservatives', icon: 'M20 6 9 17l-5-5' },
  {
    label: '100% vegetarian',
    icon: 'M12 22V12M12 12C12 6 17 3 21 3c0 5-3 9-9 9zM12 12C12 8 9 5 4 5c0 4 3 7 8 7',
  },
]

export default function Hero() {
  const [activeId, setActiveId] = useState('mawa')
  const product = products.find((p) => p.id === activeId)
  const hero = heroContent[activeId]
  const shown = product.sizes[hero.heroSize]
  const discount = shown.mrp
    ? Math.round((1 - shown.price / shown.mrp) * 100)
    : 0

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:gap-12 px-5 py-12 md:min-h-[min(86vh,720px)] md:grid-cols-2 md:py-16">
        {/* LEFT: copy */}
        <div
          key={activeId}
          className="order-2 animate-[heroIn_.5s_ease-out] md:order-1 md:pr-6"
        >
          <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-[.12em] text-white">
            {hero.eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-[clamp(38px,5.2vw,60px)] font-extrabold leading-[1.02] text-ink">
            {hero.title}
            <br />
            <span className="text-brand-dark">{hero.highlight}</span>
          </h1>
          <p className="mt-4 max-w-[46ch] text-lg text-muted">{hero.sub}</p>

          {/* price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-heading text-4xl text-ink">
              {inr(shown.price)}
            </span>
            {shown.mrp && <s className="text-muted">MRP {inr(shown.mrp)}</s>}
            <span className="text-sm text-muted">
              {hero.heroSize} · free delivery
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/product/${product.slug}`}
              className="inline-flex min-h-12 w-full justify-center sm:w-auto items-center rounded-full bg-brand px-7 font-bold text-ink shadow-[0_6px_0_#c75400] transition hover:-translate-y-0.5 hover:bg-brand-dark hover:text-white active:translate-y-[3px] active:shadow-[0_3px_0_#9e4300]"
            >
              Shop {product.name.split(' ').slice(0, 2).join(' ')}
            </Link>
            <Link
              to="/#shop"
              className="inline-flex min-h-12 w-full justify-center sm:w-auto items-center rounded-full border-2 border-ink px-7 font-bold text-ink transition hover:bg-ink hover:text-white"
            >
              Compare flavours
            </Link>
          </div>

          {/* badges */}
          <ul className="mt-7 flex flex-wrap gap-2">
            {badges.map((b) => (
              <li
                key={b.label}
                className="flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-sm font-medium text-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-brand-dark"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={b.icon} />
                </svg>
                {b.label}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">*per 100g</p>
        </div>

        {/* RIGHT: jar + switcher */}
        <div className="order-1 flex flex-col items-center md:order-2">
          <div className="relative grid aspect-square w-full max-w-[460px] place-items-center">
            {/* colour blob behind the jar */}
            <div
              className={`absolute inset-[8%] rounded-full transition-colors duration-500 ${hero.blob}`}
            />

            <img
              key={hero.cutout}
              src={hero.cutout}
              alt={`${product.name} jar`}
              className="relative z-10 w-[62%] animate-[heroIn_.6s_ease-out] drop-shadow-[0_30px_40px_rgba(15,62,65,.25)]"
            />

            {/* floating stat chips */}
            <div className="absolute left-2 md:left-0 top-[14%] z-20 animate-[floaty_4s_ease-in-out_infinite] rounded-2xl bg-white px-3.5 py-2 shadow-lg motion-reduce:animate-none">
              <p className="font-heading text-xl md:text-2xl leading-none text-ink">
                23g
              </p>
              <p className="text-[11px] md:text-xs text-muted">
                protein / 100g
              </p>
            </div>

            <div className="absolute bottom-[14%] right-2 md:right-0 z-20 animate-[floaty_4s_ease-in-out_infinite_1.5s] rounded-2xl bg-ink px-3.5 py-2 text-white shadow-lg motion-reduce:animate-none">
              <p className="font-heading text-sm md:text-lg leading-none">
                {discount ? `${discount}% off` : 'Free delivery'}
              </p>
              <p className="text-[11px] md:text-xs text-white/70">
                {discount ? `MRP ${inr(shown.mrp)}` : 'on every order'}
              </p>
            </div>
          </div>

          {/* flavour switcher */}
          <div
            role="group"
            aria-label="Choose flavour"
            className="mt-8 flex gap-1.5 sm:gap-2 rounded-full bg-white p-1.5 shadow-sm"
          >
            {products.map((p) => {
              const active = p.id === activeId
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 sm:pr-4 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    active ? 'bg-ink text-white' : 'text-ink hover:bg-cream'
                  }`}
                >
                  <img
                    src={heroContent[p.id].cutout}
                    alt=""
                    className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-cream object-contain p-0.5 shrink-0"
                  />
                  <span className="md:hidden">
                    {p.id === 'mawa' ? 'Mawa Malai' : 'Dark Choco'}
                  </span>
                  <span className="hidden md:inline">{p.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
