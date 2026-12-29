const ROWS = [
  {
    feature: 'Protein per 100g',
    lagad: '30g (Peanuts + Whey Isolate)',
    regular: '22g – 25g',
  },
  {
    feature: 'Palm Oil / Hydrogenated Fat',
    lagad: '0% — Strictly Zero',
    regular: 'Commonly added as stabilizer',
  },
  {
    feature: 'Refined White Sugar',
    lagad: 'None (Unrefined Cane / Jaggery)',
    regular: 'High-fructose / refined sugar',
  },
  {
    feature: 'Indian Flavours',
    lagad: 'Mawa Malai & Dark Choco Crispy',
    regular: 'Generic sweet / plain',
  },
  {
    feature: 'Oil Separation',
    lagad: 'Smooth, small-batch roast',
    regular: 'Heavy oil pooling on top',
  },
]

export default function Comparison() {
  return (
    <section
      id="why"
      className="scroll-mt-20 py-14 sm:py-20 bg-cream/60 border-y border-black/5"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-dark">
            Clean Label Check
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-1">
            Lagad&apos;s vs. Regular Peanut Butter
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white border border-black/5 shadow-sm">
          <div className="min-w-[480px]">
            <div className="grid grid-cols-12 bg-ink text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3.5 px-4 sm:px-6">
              <div className="col-span-4">What Matters</div>
              <div className="col-span-4 text-cream">Lagad&apos;s Nutrition</div>
              <div className="col-span-4 text-white/60">Regular PB</div>
            </div>

            <div className="divide-y divide-black/5">
              {ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 py-4 px-4 sm:px-6 text-xs sm:text-sm gap-2 items-center"
                >
                  <div className="col-span-4 font-semibold text-ink">
                    {row.feature}
                  </div>
                  <div className="col-span-4 font-semibold text-green-700">
                    ✓ {row.lagad}
                  </div>
                  <div className="col-span-4 text-muted">✕ {row.regular}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
