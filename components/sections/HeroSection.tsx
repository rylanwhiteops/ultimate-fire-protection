'use client'
import React from 'react'
import Link from 'next/link'
import { Component as HorizonHero } from '@/components/ui/horizon-hero-section'
import VaporizeTextCycle, { Tag } from '@/components/ui/vapour-text-effect'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

const VAPOUR_TEXTS = [
  'FIRE SUPPRESSION',
  'SPRINKLER DESIGN',
  'LIFE SAFETY SYSTEMS',
  'BUILT TO CODE.',
]

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* 3D Background — full viewport */}
      <div className="relative w-full" style={{ height: '100vh', background: '#0a0a0a' }}>
        <HorizonHero />

        {/* Overlay content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          {/* Vapour text */}
          <div style={{ width: '100%', maxWidth: '900px', height: 'clamp(80px, 12vw, 140px)' }}>
            <VaporizeTextCycle
              texts={VAPOUR_TEXTS}
              font={{
                fontFamily: "'PP Neue Machina', sans-serif",
                fontSize: 'clamp(40px, 7vw, 100px)',
                fontWeight: 800,
              }}
              color="rgb(212, 160, 23)"
              spread={5}
              density={5}
              animation={{ vaporizeDuration: 2, fadeInDuration: 0.8, waitDuration: 1.5 }}
              direction="left-to-right"
              alignment="center"
              tag={Tag.H1}
            />
          </div>

          {/* Gold divider */}
          <div
            className="mt-6 mb-5"
            style={{ width: '40px', height: '1px', background: '#D4A017' }}
          />

          {/* Subtext */}
          <p
            className="text-sm md:text-base uppercase tracking-widest max-w-lg"
            style={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '0.15em' }}
          >
            Commercial fire suppression &amp; sprinkler contractors serving Hamilton, Kitchener,
            Toronto and surrounding areas
          </p>

          {/* CTA */}
          <Link
            href="/projects"
            className="mt-8 px-8 py-3 text-sm tracking-widest uppercase font-medium transition-all duration-300 pointer-events-auto"
            style={{
              border: '1px solid #D4A017',
              color: '#D4A017',
              letterSpacing: '0.2em',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#D4A017'
              e.currentTarget.style.color = '#0a0a0a'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = '#D4A017'
            }}
          >
            View Our Work
          </Link>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Scroll
          </span>
          <ChevronDown size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
        </motion.div>
      </div>
    </section>
  )
}
