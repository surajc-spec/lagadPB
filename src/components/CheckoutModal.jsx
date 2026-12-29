import { useState } from 'react'
import { useCart } from '../context/CartContext'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

const PINCODE_MAP = {
  '411001': { city: 'Pune', state: 'Maharashtra' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '110001': { city: 'New Delhi', state: 'Delhi' },
  '560001': { city: 'Bengaluru', state: 'Karnataka' },
  '500001': { city: 'Hyderabad', state: 'Telangana' },
}

export default function CheckoutModal() {
  const {
    items,
    count,
    shippingFee,
    total,
    checkoutOpen,
    setCheckoutOpen,
    clearCart,
  } = useCart()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    pincode: '',
    city: '',
    state: '',
    address: '',
    payment: 'upi',
  })
  const [errors, setErrors] = useState({})
  const [orderId, setOrderId] = useState(null)

  if (!checkoutOpen) return null

  const handlePincode = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 6)
    const hit = PINCODE_MAP[clean]
    setForm((prev) => ({
      ...prev,
      pincode: clean,
      city: hit ? hit.city : prev.city,
      state: hit ? hit.state : prev.state,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required.'
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid 10-digit mobile number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.'
    if (!/^\d{6}$/.test(form.pincode.trim()))
      next.pincode = 'Enter a valid 6-digit pincode.'
    if (!form.city.trim()) next.city = 'City is required.'
    if (!form.state.trim()) next.state = 'State is required.'
    if (form.address.trim().length < 8)
      next.address = 'Enter your complete delivery address.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setOrderId(`LGD-${Math.floor(100000 + Math.random() * 900000)}`)
    clearCart()
  }

  const handleClose = () => {
    setOrderId(null)
    setErrors({})
    setCheckoutOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#fffdf9] border border-black/10 shadow-2xl">
        <div className="sticky top-0 bg-white px-6 py-4 border-b border-black/10 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-ink">
            {orderId ? 'Order Confirmed' : 'Express Checkout'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="h-9 w-9 rounded-full hover:bg-cream text-ink font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {orderId ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 text-2xl font-bold flex items-center justify-center mx-auto">
              ✓
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-dark">
              Order #{orderId}
            </p>
            <h3 className="font-heading text-2xl font-extrabold text-ink">
              Thanks, {form.fullName}! Your jars are on the way.
            </h3>
            <p className="text-sm text-muted max-w-md mx-auto">
              Confirmation sent to <strong>{form.email}</strong>. Dispatches
              within 24 hours to {form.city}, {form.state} ({form.pincode}).
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full bg-brand-dark text-white px-7 py-3 text-sm font-semibold hover:bg-ink cursor-pointer"
            >
              Back to Store
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
            <div className="rounded-2xl bg-cream/80 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Order Summary ({count} items)
                </p>
                <p className="text-sm font-semibold text-ink mt-0.5">
                  {items.map((i) => `${i.qty}× ${i.name} (${i.size})`).join(', ')}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-heading text-2xl font-extrabold text-ink">
                  {inr(total)}
                </p>
                <p className="text-[11px] font-semibold text-green-700">
                  {shippingFee === 0 ? 'Free Shipping' : `+ ${inr(shippingFee)} shipping`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => handlePincode(e.target.value)}
                  placeholder="e.g. 411001"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
                {errors.pincode && (
                  <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="City"
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder="State"
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
                  />
                  {errors.state && (
                    <p className="text-xs text-red-600 mt-1">{errors.state}</p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House no., building, street, landmark"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Payment Method
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'upi', label: 'UPI / GPay' },
                  { id: 'card', label: 'Card' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setForm({ ...form, payment: m.id })}
                    className={`rounded-xl border-2 py-2.5 px-2 text-xs font-semibold transition cursor-pointer ${
                      form.payment === m.id
                        ? 'border-ink bg-cream text-ink'
                        : 'border-gray-200 bg-white text-muted'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand hover:bg-brand-dark text-ink hover:text-white py-3.5 font-bold text-base shadow-[0_4px_0_#c75400] transition-all cursor-pointer"
            >
              Place Order · {inr(total)}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
