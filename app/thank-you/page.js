'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Image from 'next/image'

function FloatingParticle({ delay, x, duration }) {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-gold/40"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        animation: `float ${duration}s ${delay}s ease-in-out infinite`,
      }}
    />
  )
}

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  delay: Math.random() * 3,
  x: Math.random() * 100,
  duration: 4 + Math.random() * 4,
}))

export default function ThankYouPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="noise-bg min-h-screen bg-ink flex items-center justify-center px-4 overflow-hidden">
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-100vh) scale(0); opacity: 0; }
        }

        @keyframes checkDraw {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes ringExpand {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes textReveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ring-anim {
          animation: ringExpand 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }

        .check-anim {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: checkDraw 0.6s ease forwards;
          animation-delay: 0.8s;
        }

        .title-anim {
          opacity: 0;
          animation: textReveal 0.7s ease forwards;
          animation-delay: 1.1s;
        }

        .sub-anim {
          opacity: 0;
          animation: textReveal 0.7s ease forwards;
          animation-delay: 1.3s;
        }

        .btn-anim {
          opacity: 0;
          animation: textReveal 0.7s ease forwards;
          animation-delay: 1.5s;
        }

        .stars-anim {
          opacity: 0;
          animation: textReveal 0.7s ease forwards;
          animation-delay: 1.7s;
        }
      `}</style>

      {/* Background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {mounted && particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-md mx-auto">
        {/* Success icon */}
        <div className="flex justify-center mb-10">
          <div className="ring-anim relative w-28 h-28">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
            {/* Middle ring */}
            <div className="absolute inset-3 rounded-full border border-gold/30" />
            {/* Inner circle */}
            <div
              className="absolute inset-5 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(201,168,76,0.1)' }}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" className="check-anim" />
              </svg>
            </div>

            {/* Orbiting dot */}
            <div
              className="absolute w-2 h-2 rounded-full bg-gold"
              style={{
                top: '5px',
                left: '50%',
                transform: 'translateX(-50%)',
                animation: 'orbit 4s linear infinite',
                transformOrigin: '0 50px',
              }}
            />
          </div>
        </div>

         <div className=' flex justify-center'>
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


        {/* Text */}
        <h1 className="title-anim font-display text-5xl md:text-6xl font-light text-cream mb-4 leading-tight">
          Thank You{' '}
          <span
            className="font-semibold italic"
            style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            🙌
          </span>
        </h1>

        <p className="sub-anim font-body text-muted text-sm tracking-widest uppercase mb-2">
          Your review has been received
        </p>

        <p className="sub-anim font-body text-cream/50 text-sm leading-relaxed mt-3 mb-10">
          We truly appreciate you taking the time to share your experience.
          Your feedback helps us serve you better.
        </p>

           

        {/* Decorative stars */}
        <div className="stars-anim flex items-center justify-center gap-1.5 mb-10">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg
              key={s}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="#C9A84C"
              style={{ filter: 'drop-shadow(0 0 4px rgba(201,168,76,0.5))' }}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>

        {/* CTA */}
        <div className="btn-anim space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gold text-ink font-body font-semibold text-sm tracking-widest uppercase px-8 py-4 rounded-lg transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] active:scale-[0.98]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Write Another Review
          </Link>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mt-16">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/30" />
          <div className="w-1 h-1 rounded-full bg-gold/40" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/30" />
        </div>
      </div>
    </div>
  )
}
