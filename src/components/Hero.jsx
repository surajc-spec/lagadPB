// src/components/Hero.jsx
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

const slides = [
  {
    image: '/images/hero.jpg',
    alt: 'Peanut butter and chocolate swirl on a mustard plate',
    eyebrow: 'High Protein Peanut Butter',
    title: "Flavour you'll crave.",
    highlight: "Protein you'll feel.",
    sub: 'Indian dessert flavours, 79% roasted peanuts, zero palm oil. Made in Pune.',
    buttons: [
      { label: 'Shop Now', to: '/#shop', primary: true },
      { label: "Why Lagad's", to: '/#why' },
    ],
  },
  {
    image: '/images/hero-gym.jpg',
    alt: 'Man spreading peanut butter on toast after a workout',
    eyebrow: 'Post-workout fuel',
    title: 'Your gym toast',
    highlight: 'just got an upgrade.',
    sub: 'Up to 23g protein per 100g in every spoon.',
    buttons: [
      { label: 'Shop Dark Chocolate Crispy', to: '/product/dark-chocolate-crispy', primary: true },
    ],
  },
  {
    image: '/images/hero-friends.jpg',
    alt: 'Two friends sharing peanut butter, a shake and oats',
    eyebrow: 'Made for sharing',
    title: 'Mithai taste.',
    highlight: 'Zero guilt.',
    sub: 'Mawa Malai Creamy: the flavour you grew up with, now high protein.',
    buttons: [
      { label: 'Shop Mawa Malai', to: '/product/mawa-malai-creamy', primary: true },
    ],
  },
]

const Arrow = ({ dir }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
)

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef({ x: 0, y: 0 })
  const n = slides.length

  const go = (i) => setCurrent((i + n) % n)

  // autoplay every 5s, stops while paused or if the user prefers reduced motion
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const timer = setInterval(() => setCurrent((c) => (c + 1) % n), 5000)
    return () => clearInterval(timer) // restarting on each change resets the 5s after a click
  }, [paused, current, n])

  const onTouchStart = (e) => {
    setPaused(true)
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStart.current.x
    const dy = e.changedTouches[0].clientY - touchStart.current.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2)
      go(dx < 0 ? current + 1 : current - 1)
    setTimeout(() => setPaused(false), 6000)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(current - 1)
    if (e.key === 'ArrowRight') go(current + 1)
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
      className="relative flex min-h-[min(86vh,720px)] items-end overflow-hidden bg-[#0a2b2d] text-white md:items-center"
    >
      {/* background photos: crossfade + slow zoom */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover object-[65%_top] transition-opacity duration-[1200ms] md:object-[70%_center] ${
              i === current
                ? 'opacity-100 animate-[kenburns_7s_ease-out_forwards] motion-reduce:animate-none'
                : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* teal overlay: vertical on mobile, left-to-right on desktop */}
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(15,62,65,.35)_0%,rgba(15,62,65,.85)_38%,rgba(10,43,45,.97)_68%)] md:bg-[linear-gradient(90deg,rgba(15,62,65,.92)_0%,rgba(15,62,65,.74)_42%,rgba(15,62,65,.08)_75%)]" />

      <div className="relative z-[2] mx-auto w-full max-w-6xl px-5">
        <div className="max-w-[620px] pb-10 pt-[200px] md:py-[72px]">
          {/* all slides sit in the same grid cell so they overlap and fade */}
          <div className="grid">
            {slides.map((s, i) => {
              const active = i === current
              const Heading = i === 0 ? 'h1' : 'h2'
              return (
                <div
                  key={s.title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}`}
                  aria-hidden={!active}
                  className={`[grid-area:1/1] transition-all duration-700 ${
                    active
                      ? 'visible translate-y-0 opacity-100 delay-150'
                      : 'invisible translate-y-2.5 opacity-0'
                  }`}
                >
                  <p className="mb-3 text-sm font-bold uppercase tracking-[.12em] text-peach">
                    {s.eyebrow}
                  </p>
                  <Heading className="mb-[18px] font-heading text-[clamp(40px,8vw,68px)] font-extrabold leading-[1.02] text-white [text-shadow:0_2px_16px_rgba(0,0,0,.35)] md:[text-shadow:none]">
                    {s.title} <span className="text-peach">{s.highlight}</span>
                  </Heading>
                  <p className="mb-7 max-w-[46ch] text-[17px] opacity-90">{s.sub}</p>
                  <div className="mb-7 flex flex-wrap gap-3.5">
                    {s.buttons.map((b) => (
                      <Link
                        key={b.label}
                        to={b.to}
                        tabIndex={active ? 0 : -1}
                        className={
                          b.primary
                            ? 'inline-flex min-h-12 items-center rounded-full bg-brand px-[26px] font-bold text-ink shadow-[0_6px_0_#c75400] transition hover:-translate-y-0.5 hover:bg-brand-dark hover:text-white hover:shadow-[0_8px_0_#9e4300] active:translate-y-[3px] active:shadow-[0_3px_0_#9e4300]'
                            : 'inline-flex min-h-12 items-center rounded-full border-2 border-white/80 px-[26px] font-bold text-white transition hover:bg-white hover:text-ink'
                        }
                      >
                        {b.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* trust badges */}
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {['23g protein*', 'No palm oil', 'No preservatives'].map((t) => (
              <li key={t}>
                <span className="mr-1.5 font-bold text-peach">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-xs opacity-70">*per 100g</p>

          {/* arrows + dots */}
          <div className="mt-[22px] flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(current - 1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-white/70 bg-[#0a2b2d]/35 transition hover:bg-white hover:text-ink cursor-pointer"
            >
              <Arrow dir="left" />
            </button>
            <div className="flex gap-0.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === current}
                  onClick={() => go(i)}
                  className="grid h-11 w-11 place-items-center cursor-pointer"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-7 bg-brand' : 'w-2.5 bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(current + 1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-white/70 bg-[#0a2b2d]/35 transition hover:bg-white hover:text-ink cursor-pointer"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
