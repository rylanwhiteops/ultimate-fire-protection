'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'SERVICES', href: '/services' },
  { label: 'CONTACT', href: '/contact' },
]

function FlipNavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden whitespace-nowrap text-sm font-medium tracking-widest"
      style={{ lineHeight: 1 }}
    >
      <div className="flex text-white">
        {label.split('').map((letter, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-[110%]"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </div>
      <div className="absolute inset-0 flex" style={{ color: '#D4A017' }}>
        {label.split('').map((letter, i) => (
          <span
            key={i}
            className="inline-block translate-y-[110%] transition-transform duration-300 ease-in-out group-hover:translate-y-0"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </div>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/logo.png"
            alt="Ultimate Fire Protection"
            width={36}
            height={36}
            className="object-contain"
          />
          <span
            className="font-display text-sm md:text-base tracking-widest uppercase hidden sm:block"
            style={{ color: '#D4A017', fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800 }}
          >
            Ultimate Fire Protection
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <FlipNavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center transition-all duration-500"
        style={{
          background: '#0a0a0a',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        <button
          className="absolute top-6 right-6 text-white p-2"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={28} />
        </button>
        <div className="flex flex-col items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-4xl tracking-widest uppercase transition-colors duration-200 hover:text-gold"
              style={{
                fontFamily: "'PP Neue Machina', sans-serif",
                fontWeight: 800,
                color: '#ffffff',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D4A017')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="absolute bottom-8 text-xs tracking-widest" style={{ color: '#444' }}>
          (905) 664-0061
        </p>
      </div>
    </>
  )
}
