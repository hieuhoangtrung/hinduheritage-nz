'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    img: '/images/hero-diwali.jpg',
    title: 'Festival of Lights — Deepavali',
    subtitle: 'Celebrating the victory of light over darkness, knowledge over ignorance. Join us for our annual Papatoetoe Deepavali celebration.',
    cta: { label: 'News & Events', href: '/news' },
    accent: 'from-red-900/85',
  },
  {
    img: '/images/hero-community.jpg',
    title: 'Building Community Together',
    subtitle: 'Founded in 2002, HHRF (NZ) unites over 500 members across 9 sub-organisations, promoting peace, harmony and cultural pride in South Auckland.',
    cta: { label: 'About Us', href: '/about-us' },
    accent: 'from-amber-900/85',
  },
  {
    img: '/images/music.jpg',
    title: 'Cultural Arts & Music',
    subtitle: 'Swar Jhankaar Sangeet Vidhyalay preserves and promotes classical Indian music and arts for young generations in New Zealand.',
    cta: { label: 'Our Communities', href: '/about-us#communities' },
    accent: 'from-red-900/85',
  },
  {
    img: '/images/community-support.jpg',
    title: 'Supporting Our Communities',
    subtitle: 'From budgeting services to ESOL facilitation, migrant settlement to career development — we are here for South Auckland families.',
    cta: { label: 'Contact Us', href: '/contact-us' },
    accent: 'from-amber-900/85',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goTo = useCallback((index: number) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent(index)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative overflow-hidden h-[400px] md:h-[480px]">
      {slides.map((slide, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
          <Image src={slide.img} alt={slide.title} fill className="object-cover" priority={i === 0} sizes="100vw" />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} to-transparent`} />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-6xl mx-auto px-8 w-full">
              <div className={`max-w-xl transition-all duration-700 ${i === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-0.5 bg-amber-400"></div>
                  <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">HHRF New Zealand</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight drop-shadow-lg">{slide.title}</h1>
                <p className="text-base text-white/90 mb-6 leading-relaxed drop-shadow">{slide.subtitle}</p>
                <div className="flex gap-3 flex-wrap">
                  <Link href={slide.cta.href} className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-6 py-3 rounded-lg transition-colors shadow-lg text-sm">
                    {slide.cta.label} →
                  </Link>
                  <Link href="/contact-us" className="border-2 border-white/70 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm">
                    Get Involved
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-2.5 backdrop-blur-sm transition-colors" aria-label="Previous">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-2.5 backdrop-blur-sm transition-colors" aria-label="Next">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'bg-amber-400 w-7 h-2.5' : 'bg-white/50 w-2.5 h-2.5 hover:bg-white/80'}`}
            aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </section>
  )
}
