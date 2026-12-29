// src/pages/NotFound.jsx
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center p-10 text-center">
      <div>
        <h1 className="font-heading text-5xl text-ink">Page not found</h1>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-ink"
        >
          Back to home
        </Link>
      </div>
    </main>
  )
}
