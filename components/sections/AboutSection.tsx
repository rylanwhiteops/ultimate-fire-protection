'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const blocks = [
  {
    photoSlot: 'exterior-job-site-ontario',
    subheading: 'Stoney Creek, Ontario',
    heading: 'Protecting What You Build.',
    body: 'Ultimate Fire Protection engineers, installs, and maintains commercial fire suppression and sprinkler systems for property managers, general contractors, and building owners across Hamilton, Kitchener, Toronto and surrounding areas.',
    reverse: false,
  },
  {
    photoSlot: 'interior-sprinkler-install',
    subheading: 'Licensed & Insured',
    heading: 'Installed Right. Every Time.',
    body: 'Our certified technicians bring code-compliant craftsmanship to every project — from design through final inspection. No shortcuts, no callbacks. Every system we touch is built to last and built to code.',
    reverse: true,
  },
  {
    photoSlot: 'nico-fire-protection',
    subheading: 'Expanded Capabilities',
    heading: 'Now Includes NICO Fire Protection.',
    body: 'Through our acquisition of NICO Fire Protection, we\'ve expanded our service territory and team — bringing decades of additional expertise under one roof. Broader reach, same trusted standard.',
    reverse: false,
  },
]

export default function AboutSection() {
  return (
    <section style={{ background: '#0a0a0a', borderTop: '1px solid #1f1f1f' }}>
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-12">
        <div className="flex items-center gap-4">
          <div style={{ width: '30px', height: '1px', background: '#D4A017' }} />
          <span
            className="text-xs uppercase tracking-[0.3em]"
            style={{ color: '#D4A017' }}
          >
            About
          </span>
        </div>
        <h2
          className="mt-5"
          style={{
            fontFamily: "'PP Neue Machina', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            letterSpacing: '-0.03em',
            color: '#ffffff',
            lineHeight: 1,
            maxWidth: '600px',
          }}
        >
          Who We Are
        </h2>
      </div>

      {/* Alternating blocks */}
      <div className="max-w-6xl mx-auto px-6 pb-20 flex flex-col gap-0">
        {blocks.map((block, i) => (
          <motion.div
            key={block.photoSlot}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-0 ${i < blocks.length - 1 ? 'border-b' : ''}`}
            style={{ borderColor: '#1f1f1f' }}
          >
            {/* Image */}
            {/* PHOTO SLOT: See photoSlot attribute */}
            <div
              className={`relative overflow-hidden ${block.reverse ? 'md:order-2' : 'md:order-1'}`}
              style={{ aspectRatio: '16/10', background: '#111111' }}
            >
              <Image
                src="/images/placeholder.jpg"
                alt={block.heading}
                fill
                className="object-cover"
                data-photo-slot={block.photoSlot}
                style={{ opacity: 0.5 }}
              />
              {/* Number overlay */}
              <div
                className="absolute top-6 left-6"
                style={{
                  fontFamily: "'PP Neue Machina', sans-serif",
                  fontWeight: 800,
                  fontSize: '0.65rem',
                  color: 'rgba(212,160,23,0.5)',
                  letterSpacing: '0.2em',
                }}
              >
                0{i + 1}
              </div>
            </div>

            {/* Text */}
            <div
              className={`flex flex-col justify-center p-10 md:p-14 ${block.reverse ? 'md:order-1' : 'md:order-2'}`}
              style={{ borderLeft: block.reverse ? 'none' : '1px solid #1f1f1f', borderRight: block.reverse ? '1px solid #1f1f1f' : 'none' }}
            >
              <span
                className="text-xs uppercase tracking-[0.25em] mb-5 block"
                style={{ color: '#D4A017' }}
              >
                {block.subheading}
              </span>
              <h3
                className="mb-5"
                style={{
                  fontFamily: "'PP Neue Machina', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}
              >
                {block.heading}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#888888', maxWidth: '360px' }}
              >
                {block.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
