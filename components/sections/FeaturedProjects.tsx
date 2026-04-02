'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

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

function ProjectCard({ project }: { project: typeof featured[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="relative overflow-hidden rounded-lg cursor-pointer"
      style={{ aspectRatio: '4/5', background: '#111111' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* PHOTO SLOT: Commercial project photo */}
      <img
        src={project.img}
        alt={project.name}
        data-photo-slot={project.photoSlot}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
      />

      {/* Gradient overlay always present */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)' }}
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: 'rgba(10,10,10,0.4)', opacity: hovered ? 1 : 0 }}
      />

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {/* Type tag */}
        <span
          className="text-xs uppercase tracking-widest mb-2 block"
          style={{ color: '#D4A017', letterSpacing: '0.15em' }}
        >
          {project.type}
        </span>

        {/* Project name */}
        <h3
          className="font-display text-xl md:text-2xl mb-1"
          style={{
            fontFamily: "'PP Neue Machina', sans-serif",
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.01em',
          }}
        >
          {project.name}
        </h3>

        {/* City + Year */}
        <p className="text-xs" style={{ color: '#888888' }}>
          {project.city} · {project.year}
        </p>
      </div>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="py-24 px-6" style={{ background: '#0a0a0a' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span
              className="text-xs uppercase tracking-widest block mb-4"
              style={{ color: '#D4A017', letterSpacing: '0.2em' }}
            >
              Selected Work
            </span>
            <h2
              className="font-display text-4xl md:text-5xl"
              style={{
                fontFamily: "'PP Neue Machina', sans-serif",
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              Featured Projects
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-widest group"
            style={{ color: '#D4A017', letterSpacing: '0.2em' }}
          >
            See All Projects
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
