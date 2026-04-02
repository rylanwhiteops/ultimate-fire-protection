'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

const blocks = [
  {
    imgUrl: '/images/placeholder.jpg',
    photoSlot: 'exterior-job-site-ontario',
    subheading: 'Stoney Creek, Ontario',
    heading: 'Protecting What You Build.',
    body: 'Ultimate Fire Protection engineers, installs, and maintains commercial fire suppression and sprinkler systems for property managers, general contractors, and building owners across Hamilton, Kitchener, Toronto and surrounding areas.',
  },
  {
    imgUrl: '/images/placeholder.jpg',
    photoSlot: 'interior-sprinkler-install',
    subheading: 'Licensed & Insured',
    heading: 'Installed Right. Every Time.',
    body: 'Our certified technicians bring code-compliant craftsmanship to every project — from design through final inspection. No shortcuts, no callbacks.',
  },
  {
    imgUrl: '/images/placeholder.jpg',
    photoSlot: 'nico-fire-protection',
    subheading: 'Expanded Capabilities',
    heading: 'Now Includes NICO Fire Protection.',
    body: 'Through our acquisition of NICO Fire Protection, we\'ve expanded our service territory and team — bringing decades of additional expertise under one roof.',
  },
]

const IMG_PADDING = 12

function StickyBlock({
  imgUrl,
  photoSlot,
  subheading,
  heading,
  body,
}: (typeof blocks)[0]) {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['end end', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <div style={{ paddingLeft: IMG_PADDING, paddingRight: IMG_PADDING }}>
      <div className="relative" style={{ height: '150vh' }}>
        {/* Sticky image */}
        <motion.div
          ref={targetRef}
          style={{
            backgroundImage: `url(${imgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: `calc(100vh - ${IMG_PADDING * 2}px)`,
            top: IMG_PADDING,
            scale,
            position: 'sticky',
            zIndex: 0,
            overflow: 'hidden',
            borderRadius: '1.5rem',
          }}
        >
          {/* Dark overlay */}
          <motion.div
            style={{ opacity, position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.7)' }}
          />
        </motion.div>

        {/* Text overlay on top of sticky image */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          style={{ zIndex: 1, top: IMG_PADDING, height: `calc(100vh - ${IMG_PADDING * 2}px)` }}
        >
          <span
            className="text-xs uppercase tracking-widest mb-4"
            style={{ color: '#D4A017', letterSpacing: '0.2em' }}
          >
            {subheading}
          </span>
          <h2
            className="font-display text-4xl md:text-6xl mb-6 max-w-2xl"
            style={{
              fontFamily: "'PP Neue Machina', sans-serif",
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            {heading}
          </h2>
          <p className="text-base md:text-lg max-w-xl" style={{ color: '#888888', lineHeight: 1.7 }}>
            {body}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AboutSection() {
  return (
    <section style={{ background: '#0a0a0a' }}>
      {/* Section header */}
      <div className="text-center py-20 px-6">
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: '#D4A017', letterSpacing: '0.2em' }}
        >
          About Us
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
          Who We Are
        </h2>
      </div>

      {blocks.map((block) => (
        /* PHOTO SLOT: See photoSlot attribute for swap location */
        <StickyBlock key={block.photoSlot} {...block} />
      ))}
    </section>
  )
}
