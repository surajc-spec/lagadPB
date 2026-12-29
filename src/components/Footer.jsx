import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="bg-ink text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/lagad-logo.png"
              alt="Lagad's Nutrition"
              className="h-9 w-auto object-contain bg-white rounded-lg p-1"
            />
            <div>
              <div className="font-heading text-xl font-bold">
                Lagad&apos;s Nutrition
              </div>
              <p className="text-xs text-white/70">
                High Protein Peanut Butter · Zero Palm Oil · @lagadsnutrition
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-white/75">
            <Link to="/#shop" className="hover:text-white">
              Shop
            </Link>
            <Link to="/#why" className="hover:text-white">
              Why Lagad&apos;s
            </Link>
            <Link to="/#faq" className="hover:text-white">
              FAQ
            </Link>
            <span>© 2026 Lagad&apos;s Nutrition</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <span>Redesign concept by Suraj Chougule</span>
          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com/iam_surajsc"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              Instagram (@iam_surajsc)
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white underline underline-offset-4"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
