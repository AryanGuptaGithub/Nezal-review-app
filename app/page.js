'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast, { Toaster } from 'react-hot-toast'
import Image from 'next/image'

const PROFESSIONS = ['Homemaker', 'Student', 'Self-Employed', 'Services', 'Business']

const STEPS = [
  { id: 1, label: 'About You',    sublabel: 'Personal details'   },
  { id: 2, label: 'Profession',   sublabel: 'What you do'        },
  { id: 3, label: 'Your Review',  sublabel: 'Product & feedback' },
  { id: 4, label: 'Rating',       sublabel: 'Final score'        },
]

/* ── Star Rating ── */
function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0)
  const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent']

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= (hovered || value)
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="focus:outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            >
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill={filled ? '#C9A84C' : 'none'}
                stroke={filled ? '#C9A84C' : '#2A2A35'}
                strokeWidth="1.5"
                style={{
                  filter: filled ? 'drop-shadow(0 0 8px rgba(201,168,76,0.6))' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>
          )
        })}
      </div>
      <div className="h-6 flex items-center justify-center">
        {(hovered || value) > 0 && (
          <span className="text-sm font-body tracking-widest uppercase text-gold">
            {labels[hovered || value]}
          </span>
        )}
      </div>
    </div>
  )
}

/* ── Step Indicator ── */
function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((step, idx) => {
        const done   = step.id < current
        const active = step.id === current
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-body font-semibold transition-all duration-300"
                style={{
                  background:   done ? '#C9A84C' : 'transparent',
                  border:       active ? '2px solid #C9A84C' : done ? '2px solid #C9A84C' : '2px solid #2A2A35',
                  color:        done ? '#0A0A0F' : active ? '#C9A84C' : '#6B6B7A',
                  boxShadow:    active ? '0 0 16px rgba(201,168,76,0.4)' : 'none',
                }}
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : step.id}
              </div>
              <span
                className="mt-1.5 text-[10px] font-body tracking-widest uppercase hidden sm:block"
                style={{ color: active || done ? '#C9A84C' : '#6B6B7A' }}
              >
                {step.label}
              </span>
            </div>

            {idx < STEPS.length - 1 && (
              <div
                className="w-10 sm:w-16 h-px mx-1 transition-all duration-500"
                style={{ background: step.id < current ? '#C9A84C' : '#2A2A35' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ── Main Page ── */
export default function ReviewPage() {
  const router = useRouter()
  const [step, setStep]       = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm]       = useState({
    name: '', email: '', phone: '',
    profession: '', product: '', review: '', rating: 0,
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }))
  }

  const validateStep = (s) => {
    const errs = {}
    if (s === 1 && !form.name.trim())     errs.name    = 'Your name is required'
    if (s === 3 && !form.product.trim())  errs.product = 'Product name is required'
    if (s === 3 && !form.review.trim())   errs.review  = 'Please write your review'
    if (s === 4 && form.rating === 0)     errs.rating  = 'Please select a rating'
    return errs
  }

  const goNext = () => {
    const errs = validateStep(step)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep((s) => s + 1)
  }

  const goBack = () => { setErrors({}); setStep((s) => s - 1) }

  const handleSubmit = async () => {
    const errs = validateStep(4)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res  = await fetch('/api/reviews', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...form, profession: form.profession ? [form.profession] : [] }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong')
      toast.success('Review submitted!')
      setTimeout(() => router.push('/thank-you'), 800)
    } catch (err) {
      toast.error(err.message || 'Failed to submit review')
    } finally {
      setLoading(false)
    }
  }

  /* ─────────────────────── STEP CONTENT ─────────────────────── */
  const stepContent = {

    /* Step 1 – Personal info */
    1: (
      <div className="space-y-5">
        <div>
          <label className="label-text" htmlFor="name">
            Full Name <span className="text-gold">*</span>
          </label>
          <input id="name" name="name" type="text" value={form.name}
            onChange={handleChange} placeholder="John Doe" autoComplete="name" autoFocus
            className={`input-field ${errors.name ? 'border-red-500/60' : ''}`} />
          {errors.name && <p className="mt-1.5 text-xs text-red-400 font-body">{errors.name}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="email">
            Email Address
            <span className="ml-1 text-muted/50 normal-case font-normal tracking-normal text-[10px]">— optional</span>
          </label>
          <input id="email" name="email" type="email" value={form.email}
            onChange={handleChange} placeholder="john@example.com" autoComplete="email"
            className="input-field" />
        </div>

        <div>
          <label className="label-text" htmlFor="phone">
            Phone Number
            <span className="ml-1 text-muted/50 normal-case font-normal tracking-normal text-[10px]">— optional</span>
          </label>
          <input id="phone" name="phone" type="tel" value={form.phone}
            onChange={handleChange} placeholder="+91 98765 43210" autoComplete="tel"
            className="input-field" />
        </div>
      </div>
    ),

    /* Step 2 – Profession (single select) */
    2: (
      <div className="space-y-3">
        <p className="font-body text-sm text-muted mb-5">Select the one that best describes you.</p>
        {PROFESSIONS.map((prof) => {
          const selected = form.profession === prof
          return (
            <label
              key={prof}
              className="flex items-center gap-4 px-5 py-4 rounded-xl border cursor-pointer transition-all duration-200 group"
              style={{
                borderColor: selected ? 'rgba(201,168,76,0.6)' : '#2A2A35',
                background:  selected ? 'rgba(201,168,76,0.05)' : '#13131A',
                boxShadow:   selected ? '0 0 20px rgba(201,168,76,0.08)' : 'none',
              }}
            >
              <input type="radio" name="profession" value={prof} checked={selected}
                onChange={() => setForm((p) => ({ ...p, profession: prof }))}
                className="sr-only" />

              {/* Radio circle */}
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  borderColor: selected ? '#C9A84C' : '#2A2A35',
                  background:  selected ? '#C9A84C' : 'transparent',
                }}
              >
                {selected && <div className="w-2 h-2 rounded-full bg-ink" />}
              </div>

              <span className="font-body text-sm text-cream group-hover:text-gold transition-colors duration-200 flex-1">
                {prof}
              </span>

              {selected && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </label>
          )
        })}
      </div>
    ),

    /* Step 3 – Product & Review */
    3: (
      <div className="space-y-5">
        <div>
          <label className="label-text" htmlFor="product">
            Product Used <span className="text-gold">*</span>
          </label>
          <input id="product" name="product" type="text" value={form.product}
            onChange={handleChange} placeholder="e.g. Premium Moisturizer..." autoFocus
            className={`input-field ${errors.product ? 'border-red-500/60' : ''}`} />
          {errors.product && <p className="mt-1.5 text-xs text-red-400 font-body">{errors.product}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="review">
            Your Review <span className="text-gold">*</span>
          </label>
          <textarea id="review" name="review" value={form.review}
            onChange={handleChange} rows={5}
            placeholder="Tell us about your experience with this product..."
            className={`input-field resize-none leading-relaxed ${errors.review ? 'border-red-500/60' : ''}`} />
          <div className="flex justify-between mt-1.5">
            {errors.review
              ? <p className="text-xs text-red-400 font-body">{errors.review}</p>
              : <span />}
            <span className="text-xs text-muted font-body">{form.review.length}/2000</span>
          </div>
        </div>
      </div>
    ),

    /* Step 4 – Rating */
    4: (
      <div className="flex flex-col items-center py-4">
        <p className="font-body text-sm text-muted mb-8 text-center">
          How would you rate your overall experience?
        </p>
        <StarRating value={form.rating} onChange={(val) => {
          setForm((p) => ({ ...p, rating: val }))
          if (errors.rating) setErrors((p) => ({ ...p, rating: '' }))
        }} />
        {errors.rating && <p className="mt-4 text-xs text-red-400 font-body">{errors.rating}</p>}

        {/* Summary card — shows once a rating is chosen */}
        {form.rating > 0 && (
          <div className="mt-8 w-full bg-ink/60 border border-border rounded-xl p-5 space-y-2.5">
            <p className="text-[10px] font-body text-muted tracking-widest uppercase mb-3">Review Summary</p>
            {[
              { label: 'Name',       value: form.name },
              { label: 'Product',    value: form.product },
              { label: 'Profession', value: form.profession || '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-xs font-body text-muted">{label}</span>
                <span className="text-xs font-body text-cream font-medium">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    ),
  }

  const isLastStep = step === STEPS.length

  /* ─────────────────────── RENDER ─────────────────────── */
  return (
    <div className="noise-bg min-h-screen bg-ink">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#13131A', color: '#F5F0E8', border: '1px solid #2A2A35', fontFamily: 'var(--font-body)', fontSize: '14px' },
          success: { iconTheme: { primary: '#C9A84C', secondary: '#0A0A0F' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#F5F0E8' } },
        }}
      />

      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% -20%, rgba(201,168,76,0.07) 0%, transparent 70%)',
      }} />

      <div className="relative z-10 min-h-screen flex flex-col items-center px-4 pt-12 pb-20">

        {/* Logo + Title */}
        <div className="text-center mb-10 fade-up-child">
          <div className="flex justify-center mb-6">
  <div
    className="relative w-64 h-40"
    style={{
      filter: 'drop-shadow(0 0 12px rgba(201,168,76,0.25))',
    }}
  >
    <Image
      src="/Images/NezalLogo.png"
      alt="Nezal Company Logo"
      fill
      className="object-contain"
      priority
    />
  </div>
</div>
          <h1 className="font-display text-4xl md:text-5xl font-light text-cream tracking-tight">
            Share Your{' '}
            <span className="font-semibold italic" style={{
              background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Experience
            </span>
          </h1>
          <p className="font-body text-xs text-muted tracking-widest uppercase mt-2">
            Your feedback helps us grow
          </p>
        </div>

        <div className="w-full max-w-lg">
          {/* Step dots */}
          <StepIndicator current={step} />

          {/* Card */}
          <div
            className="bg-surface border border-border rounded-2xl p-7 sm:p-9"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.4)' }}
          >
            {/* Card header */}
            <div className="flex items-start justify-between mb-7">
              <div>
                <span className="text-xs font-body text-gold tracking-widest uppercase">
                  Step {step} of {STEPS.length}
                </span>
                <h2 className="font-display text-2xl text-cream font-medium mt-0.5">
                  {STEPS[step - 1].label}
                </h2>
                <p className="font-body text-xs text-muted mt-0.5">
                  {STEPS[step - 1].sublabel}
                </p>
              </div>

              {/* Circular progress */}
              <div className="relative w-11 h-11 flex-shrink-0">
                <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="#2A2A35" strokeWidth="2.5" />
                  <circle cx="22" cy="22" r="18" fill="none" stroke="#C9A84C" strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 18}`}
                    strokeDashoffset={`${2 * Math.PI * 18 * (1 - step / STEPS.length)}`}
                    style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-body text-gold font-semibold">
                  {Math.round((step / STEPS.length) * 100)}%
                </span>
              </div>
            </div>

            {/* Dynamic content */}
            <div className="min-h-[220px]">
              {stepContent[step]}
            </div>

            {/* Nav buttons */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-border">
              {step > 1 && (
                <button type="button" onClick={goBack}
                  className="flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-muted hover:text-cream hover:border-gold/30 transition-all duration-200 font-body text-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>
              )}

              <button
                type="button"
                onClick={isLastStep ? handleSubmit : goNext}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg font-body font-semibold text-sm tracking-widest uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #E8C97A)',
                  color: '#0A0A0F',
                  boxShadow: loading ? 'none' : '0 0 20px rgba(201,168,76,0.3)',
                }}
              >
                {loading ? (
                  <><div className="spinner" /><span>Submitting...</span></>
                ) : isLastStep ? (
                  <><span>Submit Review</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg></>
                ) : (
                  <><span>Continue</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg></>
                )}
              </button>
            </div>
          </div>

          {step === 1 && (
            <p className="text-center text-xs text-muted font-body mt-4">
              Fields marked with <span className="text-gold">*</span> are required
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
