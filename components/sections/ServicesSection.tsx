'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    num: '01',
    title: 'Fire Suppression Installation',
    tags: ['Wet Pipe', 'Dry Pipe', 'Pre-Action', 'Deluge'],
    description:
      'Full design-build fire suppression systems for commercial and industrial facilities. Engineered to NFPA and Ontario Building Code standards from initial design through final inspection.',
    badge: null,
  },
  {
    num: '02',
    title: 'Sprinkler System Design',
    tags: ['New Construction', 'Retrofit', 'Hydraulic Calcs'],
    description:
      'Code-compliant sprinkler layout and hydraulic calculations. We handle the drawings, coordination with AHJs, and stamped engineering for permit.',
    badge: null,
  },
  {
    num: '03',
    title: 'Inspections & Testing',
    tags: ['Annual', 'Quarterly', 'Monthly', 'AHJ Reports'],
    description:
      'Full-range inspection and flow testing programs. We generate compliant reports and coordinate directly with authorities having jurisdiction for certificate of occupancy.',
    badge: null,
  },
  {
    num: '04',
    title: 'Maintenance & Repairs',
    tags: ['Emergency Service', 'Head Replacement', 'Backflow'],
    description:
      'Scheduled maintenance programs and 24/7 emergency response. Head replacements, pipe repairs, backflow preventer service — we keep your system compliant between inspections.',
    badge: null,
  },
  {
    num: '05',
    title: 'NICO Fire Protection',
    tags: ['Acquired Company', 'Expanded Coverage'],
    description:
      'Through our acquisition of NICO Fire Protection, we\'ve expanded our Ontario service territory and crew. Same rigorous standard, broader reach.',
    badge: 'ACQUIRED',
  },
]

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <section style={{ background: '#0a0a0a', borderTop: '1px solid #1f1f1f' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="py-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div style={{ width: '30px', height: '1px', background: '#D4A017' }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: '#D4A017' }}>
                What We Do
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'PP Neue Machina', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                letterSpacing: '-0.03em',
                color: '#ffffff',
                lineHeight: 1,
              }}
            >
              Our Services
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs uppercase tracking-[0.2em] flex items-center gap-2 transition-colors duration-200 self-start md:self-auto"
            style={{ color: '#888888' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A017' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
          >
            Full breakdown
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Service rows */}
        <div style={{ borderTop: '1px solid #1f1f1f' }}>
          {services.map((svc, i) => (
            <motion.div
              key={svc.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group cursor-default"
              style={{ borderBottom: '1px solid #1f1f1f' }}
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              <div className="py-8 grid grid-cols-12 gap-6 items-start">
                {/* Number */}
                <div className="col-span-1 hidden md:block">
                  <span
                    style={{
                      fontFamily: "'PP Neue Machina', sans-serif",
                      fontWeight: 800,
                      fontSize: '0.65rem',
                      color: activeIdx === i ? '#D4A017' : '#333333',
                      letterSpacing: '0.1em',
                      transition: 'color 0.2s',
                    }}
                  >
                    {svc.num}
                  </span>
                </div>

                {/* Title + badge */}
                <div className="col-span-12 md:col-span-4">
                  <div className="flex items-center gap-3 mb-1">
                    <h3
                      style={{
                        fontFamily: "'PP Neue Machina', sans-serif",
                        fontWeight: 800,
                        fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)',
                        letterSpacing: '-0.02em',
                        color: activeIdx === i ? '#D4A017' : '#ffffff',
                        lineHeight: 1.1,
                        transition: 'color 0.2s',
                      }}
                    >
                      {svc.title}
                    </h3>
                    {svc.badge && (
                      <span
                        className="text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 shrink-0"
                        style={{
                          border: '1px solid #D4A017',
                          color: '#D4A017',
                          borderRadius: '2px',
                        }}
                      >
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-wider px-2 py-0.5"
                        style={{
                          background: '#111111',
                          border: '1px solid #1f1f1f',
                          color: '#555555',
                          borderRadius: '2px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="col-span-12 md:col-span-6">
                  <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                    {svc.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="col-span-1 hidden md:flex items-start justify-end pt-1">
                  <ArrowUpRight
                    size={16}
                    style={{
                      color: activeIdx === i ? '#D4A017' : '#222222',
                      transition: 'color 0.2s, transform 0.2s',
                      transform: activeIdx === i ? 'translate(2px,-2px)' : 'translate(0,0)',
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="py-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300"
            style={{ background: '#D4A017', color: '#0a0a0a' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#ff8c00' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#D4A017' }}
          >
            Get a Free Quote
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
