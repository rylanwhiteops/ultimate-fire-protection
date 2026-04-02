import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: '#0a0a0a', borderTop: '1px solid #1f1f1f' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.png"
                alt="Ultimate Fire Protection"
                width={40}
                height={40}
                className="object-contain"
              />
              <span
                className="font-display text-lg tracking-widest uppercase"
                style={{ color: '#D4A017', fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800 }}
              >
                Ultimate Fire Protection
              </span>
            </div>
            <p className="text-sm mb-6 max-w-sm" style={{ color: '#888888', lineHeight: 1.7 }}>
              Commercial fire suppression and sprinkler system installation, maintenance, and
              inspection. Serving Hamilton, Kitchener, Toronto and surrounding areas.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/UltimateFireCA/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded transition-colors duration-200 hover:bg-white/5"
                style={{ border: '1px solid #1f1f1f' }}
                aria-label="Facebook"
              >
                <FaFacebook size={16} style={{ color: '#888888' }} />
              </a>
              <a
                href="https://www.instagram.com/ultimate_fire_protection/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded transition-colors duration-200 hover:bg-white/5"
                style={{ border: '1px solid #1f1f1f' }}
                aria-label="Instagram"
              >
                <FaInstagram size={16} style={{ color: '#888888' }} />
              </a>
              <a
                href="https://www.linkedin.com/company/ultimatefireprotection/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded transition-colors duration-200 hover:bg-white/5"
                style={{ border: '1px solid #1f1f1f' }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} style={{ color: '#888888' }} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <span className="text-xs uppercase tracking-widest block mb-5" style={{ color: '#888888' }}>
              Navigation
            </span>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200 footer-nav-link"
                    style={{ color: '#cccccc' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-2 pt-8 text-xs"
          style={{ borderTop: '1px solid #1f1f1f', color: '#555555' }}
        >
          <p>© {year} Ultimate Fire Protection. All rights reserved. | Stoney Creek, ON | (905) 664-0061</p>
          <p>Serving Hamilton, Kitchener, Toronto &amp; surrounding areas</p>
        </div>
      </div>
    </footer>
  )
}
