// src/components/Navbar.jsx
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useCart } from '../context/CartContext'

const links = [
  { label: 'Shop', to: '/#shop' },
  { label: "Why Lagad's", to: '/#why' },
  { label: 'FAQ', to: '/#faq' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, setIsOpen } = useCart()
  const location = useLocation()

  // close the menu whenever the route or hash changes
  useEffect(() => setMenuOpen(false), [location])

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[#fffdf9]/95 backdrop-blur">
      <div className="bg-ink text-peach text-xs text-center py-2 px-4 font-medium tracking-wide">
        Free delivery on every order · Made in Pune
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/images/lagad-logo.png"
            alt="Lagad's Nutrition"
            className="h-9 sm:h-10 w-auto object-contain"
          />
          <span className="font-heading text-2xl font-extrabold text-ink">
            Lagad&apos;s<span className="text-brand">.</span>
          </span>
        </Link>

        {/* desktop links */}
        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-medium text-ink hover:text-brand-dark transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open cart, ${count} items`}
            className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-cream text-ink cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {count > 0 && (
              <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-ink">
                {count}
              </span>
            )}
          </button>

          {/* hamburger: mobile only */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-cream md:hidden cursor-pointer"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-ink transition ${
                  menuOpen ? 'top-2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-2 h-0.5 w-6 bg-ink transition ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-ink transition ${
                  menuOpen ? 'top-2 -rotate-45' : 'top-4'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      <nav
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? 'max-h-64 border-t border-black/10' : 'max-h-0'
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="block px-5 py-4 font-medium text-ink hover:bg-cream"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
