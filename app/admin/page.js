'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'

function StarDisplay({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={s <= rating ? '#C9A84C' : 'none'}
          stroke={s <= rating ? '#C9A84C' : '#2A2A35'}
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="ml-1.5 text-xs text-muted font-body">({rating}/5)</span>
    </div>
  )
}

function ReviewCard({ review }) {
  const date = new Date(review.createdAt)
  const formatted = date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const time = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="card group relative overflow-hidden">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
        }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink font-display font-bold text-lg flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}
          >
            {review.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-body font-semibold text-cream text-sm leading-tight">
              {review.name}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              {review.email && (
                <span className="text-xs text-muted font-body">{review.email}</span>
              )}
              {review.email && review.phone && (
                <span className="text-muted text-xs">·</span>
              )}
              {review.phone && (
                <span className="text-xs text-muted font-body">{review.phone}</span>
              )}
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-muted font-body">{formatted}</div>
          <div className="text-xs text-muted/60 font-body">{time}</div>
        </div>
      </div>

      {/* Product badge */}
      <div className="mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-body font-medium bg-gold/10 text-gold border border-gold/20">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
          </svg>
          {review.product}
        </span>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <StarDisplay rating={review.rating} />
      </div>

      {/* Review text */}
      <p className="font-body text-sm text-cream/80 leading-relaxed mb-4 line-clamp-3">
        "{review.review}"
      </p>

      {/* Professions */}
      {review.profession && review.profession.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {review.profession.map((prof) => (
            <span
              key={prof}
              className="px-2.5 py-1 rounded-md text-xs font-body bg-surface border border-border text-muted"
            >
              {prof}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        onLogin(password)
      } else {
        setError('Incorrect password. Please try again.')
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% -20%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/30 mb-5"
            style={{ boxShadow: '0 0 20px rgba(201,168,76,0.2)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-light text-cream mb-1">Admin Access</h1>
          <p className="font-body text-xs text-muted tracking-widest uppercase">
            Enter your password to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-text" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="••••••••"
              className={`input-field ${error ? 'border-red-500/60' : ''}`}
              autoFocus
            />
            {error && <p className="mt-2 text-xs text-red-400 font-body">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading || !password}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <div className="spinner" />
                Verifying...
              </>
            ) : (
              'Access Dashboard'
            )}
          </button>
        </form>

        <p className="text-center text-xs text-muted font-body mt-6">
          Default password:{' '}
          <code className="text-gold font-mono bg-gold/10 px-2 py-0.5 rounded">admin123</code>
        </p>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [adminKey, setAdminKey] = useState('')
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [searchInput, setSearchInput] = useState('')

  const fetchReviews = useCallback(async (key, searchTerm = '', rating = 'all') => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({ key })
      if (searchTerm) params.set('search', searchTerm)
      if (rating !== 'all') params.set('rating', rating)

      const res = await fetch(`/api/reviews?${params}`)
      const data = await res.json()

      if (!res.ok || !data.success) {
        if (res.status === 401) {
          setAuthenticated(false)
          return
        }
        throw new Error(data.error || 'Failed to fetch reviews')
      }

      setReviews(data.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLogin = (key) => {
    setAdminKey(key)
    setAuthenticated(true)
    fetchReviews(key)
  }

  useEffect(() => {
    if (!authenticated) return
    const timer = setTimeout(() => {
      setSearch(searchInput)
      fetchReviews(adminKey, searchInput, ratingFilter)
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput, ratingFilter, authenticated, adminKey, fetchReviews])

  if (!authenticated) {
    return <LoginScreen onLogin={handleLogin} />
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '—'

  const ratingDist = [5, 4, 3, 2, 1].map((r) => ({
    star: r,
    count: reviews.filter((rev) => rev.rating === r).length,
  }))

  return (
    <div className="noise-bg min-h-screen bg-ink">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 30% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9A84C">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <h1 className="font-display text-xl text-cream font-semibold">Review Dashboard</h1>
                <p className="text-xs text-muted font-body">Admin Panel</p>
              </div>
            </div>

            <button
              onClick={() => setAuthenticated(false)}
              className="flex items-center gap-2 text-xs font-body text-muted hover:text-cream transition-colors duration-200 border border-border hover:border-gold/30 rounded-lg px-3 py-2"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
              Logout
            </button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: 'Total Reviews',
                value: loading ? '...' : reviews.length,
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                  </svg>
                ),
              },
              {
                label: 'Avg. Rating',
                value: loading ? '...' : avgRating,
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#C9A84C">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ),
              },
              {
                label: '5-Star Reviews',
                value: loading ? '...' : reviews.filter((r) => r.rating === 5).length,
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ),
              },
              {
                label: 'This Month',
                value: loading
                  ? '...'
                  : reviews.filter(
                      (r) =>
                        new Date(r.createdAt).getMonth() === new Date().getMonth() &&
                        new Date(r.createdAt).getFullYear() === new Date().getFullYear()
                    ).length,
                icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                ),
              },
            ].map((stat) => (
              <div key={stat.label} className="card flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-cream">{stat.value}</div>
                  <div className="text-xs font-body text-muted">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search by name, product, review..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input-field pl-9"
              />
            </div>

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="input-field sm:w-48 bg-surface"
            >
              <option value="all">All Ratings</option>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {'★'.repeat(r)} ({r} star{r > 1 ? 's' : ''})
                </option>
              ))}
            </select>

            <button
              onClick={() => fetchReviews(adminKey, searchInput, ratingFilter)}
              className="inline-flex items-center gap-2 border border-border hover:border-gold/40 text-muted hover:text-cream font-body text-sm px-4 py-3 rounded-lg transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
              </svg>
              Refresh
            </button>
          </div>

          {/* Results count */}
          {!loading && (
            <div className="flex items-center justify-between mb-5">
              <p className="text-xs font-body text-muted">
                {reviews.length === 0
                  ? 'No reviews found'
                  : `Showing ${reviews.length} review${reviews.length !== 1 ? 's' : ''}`}
                {(search || ratingFilter !== 'all') && (
                  <span>
                    {' '}
                    matching your filters —{' '}
                    <button
                      onClick={() => {
                        setSearchInput('')
                        setRatingFilter('all')
                      }}
                      className="text-gold hover:underline"
                    >
                      Clear filters
                    </button>
                  </span>
                )}
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <div
                  className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full mx-auto mb-4"
                  style={{ animation: 'spin 0.8s linear infinite' }}
                />
                <p className="text-xs font-body text-muted tracking-widest uppercase">
                  Loading reviews...
                </p>
              </div>
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
              <p className="text-red-400 font-body text-sm mb-3">{error}</p>
              <button
                onClick={() => fetchReviews(adminKey)}
                className="text-xs font-body text-red-400 hover:text-red-300 underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && reviews.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center mb-6">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2A2A35"
                  strokeWidth="1.5"
                >
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-cream/60 mb-2">No reviews yet</h3>
              <p className="font-body text-sm text-muted max-w-xs">
                {search || ratingFilter !== 'all'
                  ? 'No reviews match your current filters. Try adjusting your search.'
                  : 'Reviews will appear here once customers start submitting them.'}
              </p>
            </div>
          )}

          {/* Reviews grid */}
          {!loading && !error && reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
