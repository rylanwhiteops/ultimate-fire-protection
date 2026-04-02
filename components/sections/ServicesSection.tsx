'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GlowCard } from '@/components/ui/spotlight-card'

const services = [
  {
    title: 'Fire Suppression Installation',
    description:
      'Full design-build fire suppression systems for commercial and industrial facilities across Ontario. Wet pipe, dry pipe, pre-action, and deluge systems engineered to code.',
    link: '/images/placeholder.jpg',
    photoSlot: 'suppression-system-install',
    color: '#0a0a0a',
    badge: null,
  },
  {
    title: 'Sprinkler System Design',
    description:
      'Code-compliant sprinkler layout and hydraulic calculations for new construction and retrofit projects across the Hamilton region.',
    link: '/images/placeholder.jpg',
    photoSlot: 'blueprints-design',
    color: '#0d0d0d',
    badge: null,
  },
  {
    title: 'Inspections & Testing',
    description:
      'Annual, quarterly, and monthly inspections. Full reports and AHJ coordination for certificate of occupancy.',
    link: '/images/placeholder.jpg',
    photoSlot: 'inspector-at-panel',
    color: '#0a0a0a',
    badge: null,
  },
  {
    title: 'Maintenance & Repairs',
    description:
      'Emergency service and scheduled maintenance. Head replacements, pipe repairs, backflow preventer service.',
    link: '/images/placeholder.jpg',
    photoSlot: 'maintenance-work',
    color: '#0d0d0d',
    badge: null,
  },
  {
    title: 'NICO Fire Protection',
    description:
      'Acquired company bringing expanded Ontario coverage and additional certified technicians. Same trusted service, broader reach.',
    link: '/images/placeholder.jpg',
    photoSlot: 'nico-team-logo',
    color: '#111008',
    badge: 'ACQUIRED COMPANY',
  },
]

interface CardProps {
  i: number
  title: string
  description: string
  imgUrl: string
  color: string
  badge: string | null
  progress: import('framer-motion').MotionValue<number>
  range: [number, number]
  targetScale: number
}

function ServiceCard({ i, title, description, imgUrl, color, badge, progress, range, targetScale }: CardProps) {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  })
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1])
  const scale = useTransform(progress, range, [1, targetScale])

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
          border: '1px solid #1f1f1f',
        }}
        className="relative flex flex-col md:flex-row -top-[15%] h-auto md:h-[450px] w-[90%] max-w-4xl rounded-2xl overflow-hidden origin-top"
      >
        {/* Content side */}
        <div className="flex flex-col justify-center p-8 md:p-12 md:w-1/2">
          {badge && (
            <span
              className="text-xs uppercase tracking-widest mb-4 inline-block px-3 py-1 border"
              style={{ color: '#D4A017', borderColor: '#D4A017', borderRadius: '4px' }}
            >
              {badge}
            </span>
          )}
          <h3
            className="font-display text-2xl md:text-3xl mb-4"
            style={{
              fontFamily: "'PP Neue Machina', sans-serif",
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              borderLeft: '3px solid #D4A017',
              paddingLeft: '1rem',
            }}
          >
            {title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>
            {description}
          </p>
        </div>

        {/* Image side */}
        {/* PHOTO SLOT: see data-photo-slot */}
        <div className="md:w-1/2 h-48 md:h-full overflow-hidden relative">
          <motion.div
            className="w-full h-full"
            style={{ scale: imageScale }}
          >
            <img
              src={imgUrl}
              alt={title}
              data-photo-slot={`service-${title.toLowerCase().replace(/\s+/g, '-')}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  return (
    <section style={{ background: '#0a0a0a' }}>
      {/* Section header */}
      <div className="text-center pt-20 pb-12 px-6">
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: '#D4A017', letterSpacing: '0.2em' }}
        >
          What We Do
        </span>
        <h2
          className="font-display text-4xl md:text-6xl mt-4"
          style={{
            fontFamily: "'PP Neue Machina', sans-serif",
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          Our Services
        </h2>
      </div>

      <div ref={container}>
        {services.map((service, i) => {
          const targetScale = 1 - (services.length - i) * 0.05
          return (
            <ServiceCard
              key={service.title}
              i={i}
              title={service.title}
              description={service.description}
              imgUrl={service.link}
              color={service.color}
              badge={service.badge}
              progress={scrollYProgress}
              range={[i * 0.2, 1]}
              targetScale={targetScale}
            />
          )
        })}
      </div>
    </section>
  )
}
