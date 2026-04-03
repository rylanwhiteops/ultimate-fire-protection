'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const featured = [
  {
    id: 1,
    name: 'Warehouse Distribution Centre',
    city: 'Hamilton, ON',
    year: 2024,
    type: 'Warehouse',
    img: '/images/placeholder.jpg',
    photoSlot: 'project-warehouse-hamilton',
  },
  {
    id: 2,
    name: 'Medical Office Complex',
    city: 'Stoney Creek, ON',
    year: 2024,
    type: 'Medical',
    img: '/images/placeholder.jpg',
    photoSlot: 'project-medical-stoneycreek',
  },
  {
    id: 3,
    name: 'Nursing Home',
    city: 'Hamilton, ON',
    year: 2023,
    type: 'Healthcare',
    img: '/images/placeholder.jpg',
    photoSlot: 'project-nursing-home-hamilton',
  },
]

function ProjectCard({ project, index }: { project: typeof featured[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative overflow-hidden cursor-pointer"
      style={{ background: '#0d0d0d', border: '1px solid #1f1f1f' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      {/* PHOTO SLOT: Commercial project photo */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
        <img
          src={project.img}
          alt={project.name}
          data-photo-slot={project.photoSlot}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)', opacity: 0.55 }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 60%)' }}
        />
        {/* Type tag */}
        <div className="absolute top-4 left-4">
          <span
            className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1"
            style={{
              background: 'rgba(10,10,10,0.8)',
              border: '1px solid #1f1f1f',
              color: '#D4A017',
            }}
          >
            {project.type}
          </span>
        </div>
      </div>

      {/* Bottom info */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderTop: '1px solid #1f1f1f' }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'PP Neue Machina', sans-serif",
              fontWeight: 800,
              fontSize: '0.95rem',
              letterSpacing: '-0.01em',
              color: hovered ? '#D4A017' : '#ffffff',
              lineHeight: 1.2,
              transition: 'color 0.2s',
            }}
          >
            {project.name}
          </h3>
          <p className="text-xs mt-1" style={{ color: '#555555' }}>
            {project.city} · {project.year}
          </p>
        </div>
        <ArrowUpRight
          size={15}
          style={{
            color: hovered ? '#D4A017' : '#333333',
            transform: hovered ? 'translate(2px,-2px)' : 'translate(0,0)',
            transition: 'color 0.2s, transform 0.2s',
            flexShrink: 0,
          }}
        />
      </div>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  return (
    <section style={{ background: '#0a0a0a', borderTop: '1px solid #1f1f1f' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div style={{ width: '30px', height: '1px', background: '#D4A017' }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: '#D4A017' }}>
                Selected Work
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'PP Neue Machina', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                letterSpacing: '-0.03em',
                color: '#ffffff',
                lineHeight: 1,
              }}
            >
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors duration-200 self-start md:self-auto"
            style={{ color: '#888888' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A017' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
          >
            See all projects
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
