'use client'
import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'HINDU HERITAGE RESEARCH FOUNDATION (NZ)' },
  { href: '/about-us', label: 'About Us' },
  { href: '/news', label: 'News & Events' },
  { href: '/donors', label: 'Donors' },
  { href: '/contact-us', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header>
      {/* Top bar */}
      <div className="bg-amber-50 border-b border-amber-200 py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-amber-700 font-semibold text-sm italic text-center sm:text-left">
            "To promote peace and harmony"
          </p>
          <div className="text-sm text-gray-600 text-center sm:text-right">
            <span className="font-semibold">PH:</span> 09 277 5606 &nbsp;|&nbsp;
            <span className="font-semibold">FAX:</span> 09 277 5602 &nbsp;|&nbsp;
            <a href="mailto:hhresearch.foundation@gmail.com" className="text-red-700 hover:underline">
              hhresearch.foundation@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Logo bar */}
      <div className="bg-white border-b border-amber-200 py-3 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="text-4xl">🕉️</div>
            <div>
              <p className="text-red-800 font-bold text-lg leading-tight">Sansthaa</p>
              <p className="text-gray-600 text-xs">Hindu Heritage Research Foundation (NZ)</p>
            </div>
          </Link>
          <a
            href="https://www.facebook.com/pages/Hindu-Heritage-Research-FoundationNZ/190097871099918"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-2xl"
            aria-label="Facebook"
          >
            📘
          </a>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="bg-red-800 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-12">
          <div className="hidden md:flex gap-1">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link px-3 py-2 rounded hover:bg-red-700 transition-colors text-xs"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-red-900 px-4 pb-4 flex flex-col gap-2">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className="nav-link py-1 text-xs" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
