// src/pages/Home.jsx
import { products } from '../data/products'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Comparison from '../components/Comparison'
import Faq from '../components/Faq'

export default function Home() {
  return (
    <main className="flex-1">
      <title>Lagad&apos;s Nutrition | High Protein Peanut Butter, Made in Pune</title>
      <meta
        name="description"
        content="High protein peanut butter in Indian dessert flavours. No palm oil, no preservatives. Free delivery."
      />
      <Hero />

      <section
        id="shop"
        className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20"
      >
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-dark">
            Fresh Batches
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-1">
            Shop High-Protein Peanut Butter
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Comparison />
      <Faq />
    </main>
  )
}
