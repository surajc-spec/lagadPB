import { useState } from 'react'

const FAQS = [
  {
    q: 'Does Lagad’s Peanut Butter contain palm oil or hydrogenated fats?',
    a: 'Zero. We never use palm oil, emulsifiers, or hydrogenated vegetable oils. Just slow-roasted peanuts, clean whey isolate, and real flavour ingredients.',
  },
  {
    q: 'How much protein do I get per serving?',
    a: 'Every 100g packs 30g of protein—about 9.6g of clean protein per 32g (2 tbsp) serving.',
  },
  {
    q: 'Why is 1kg better value than 500g?',
    a: 'The 1kg tub saves you up to ₹189 compared to buying two 500g tubs, plus orders above ₹499 ship free across India.',
  },
  {
    q: 'How fast is delivery across India?',
    a: 'Orders placed before 2 PM dispatch the same day and arrive in 2–4 business days in metros (4–6 days across the rest of India).',
  },
]

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="scroll-mt-20 py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-dark">
            Got Questions?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white border border-black/5 shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-heading text-lg font-bold text-ink cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="text-brand-dark text-xl leading-none">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-muted leading-relaxed animate-[fadeIn_.2s]">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
