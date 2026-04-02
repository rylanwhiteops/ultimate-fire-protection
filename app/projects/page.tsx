'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  { id: 1,  name: 'Warehouse Distribution Centre', city: 'Hamilton, ON',      year: 2024, type: 'Warehouse',   img: '/images/placeholder.jpg', photoSlot: 'project-warehouse-hamilton' },
  { id: 2,  name: 'Medical Office Complex',         city: 'Stoney Creek, ON', year: 2024, type: 'Medical',     img: '/images/placeholder.jpg', photoSlot: 'project-medical-stoneycreek' },
  { id: 3,  name: 'Multi-Tenant Office Park',       city: 'Burlington, ON',   year: 2023, type: 'Office',      img: '/images/placeholder.jpg', photoSlot: 'project-office-burlington' },
  { id: 4,  name: 'Cold Storage Facility',          city: 'Kitchener, ON',    year: 2023, type: 'Industrial',  img: '/images/placeholder.jpg', photoSlot: 'project-cold-storage-kitchener' },
  { id: 5,  name: 'Nursing Home',                   city: 'Hamilton, ON',     year: 2023, type: 'Healthcare',  img: '/images/placeholder.jpg', photoSlot: 'project-nursing-home-hamilton' },
  { id: 6,  name: 'Condominium Tower',              city: 'Toronto, ON',      year: 2022, type: 'Residential', img: '/images/placeholder.jpg', photoSlot: 'project-condo-toronto' },
  { id: 7,  name: 'Retail Strip Centre',            city: 'Ancaster, ON',     year: 2022, type: 'Retail',      img: '/images/placeholder.jpg', photoSlot: 'project-retail-ancaster' },
  { id: 8,  name: 'Hospital Wing Addition',         city: 'Hamilton, ON',     year: 2022, type: 'Hospital',    img: '/images/placeholder.jpg', photoSlot: 'project-hospital-hamilton' },
  { id: 9,  name: 'Industrial Manufacturing Plant', city: 'Cambridge, ON',    year: 2021, type: 'Industrial',  img: '/images/placeholder.jpg', photoSlot: 'project-industrial-cambridge' },
  { id: 10, name: 'Mixed-Use Development',          city: 'Toronto, ON',      year: 2021, type: 'Mixed-Use',   img: '/images/placeholder.jpg', photoSlot: 'project-mixed-use-toronto' },
]

const types = ['All', ...Array.from(new Set(projects.map((p) => p.type)))]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      className="relative overflow-hidden rounded-lg cursor-pointer group"
      style={{ aspectRatio: '4/3', background: '#111111' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
    >
      {/* PHOTO SLOT: Real project photo goes here */}
      <img
        src={project.img}
        alt={project.name}
        data-photo-slot={project.photoSlot}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)' }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: 'rgba(10,10,10,0.3)', opacity: hovered ? 1 : 0 }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#D4A017' }}>
          {project.type}
        </span>
        <h3
          className="font-display text-lg md:text-xl mb-1"
          style={{ fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800, color: '#ffffff' }}
        >
          {project.name}
        </h3>
        <p className="text-xs" style={{ color: '#888888' }}>
          {project.city} · {project.year}
        </p>
      </div>
    </motion.div>
  )
}

export default function ProjectsPage() {
  const [activeType, setActiveType] = useState('All')
  const filtered = activeType === 'All' ? projects : projects.filter((p) => p.type === activeType)

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <span className="text-xs uppercase tracking-widest block mb-4" style={{ color: '#D4A017' }}>
            Our Work
          </span>
          <h1
            className="font-display text-5xl md:text-7xl mb-6"
            style={{ fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}
          >
            Projects
          </h1>
          <p className="text-base max-w-xl" style={{ color: '#888888', lineHeight: 1.7 }}>
            Commercial fire suppression and sprinkler installations across Hamilton, Kitchener, Toronto and surrounding areas.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className="text-xs uppercase tracking-widest px-4 py-2 transition-all duration-200"
              style={{
                border: `1px solid ${activeType === type ? '#D4A017' : '#1f1f1f'}`,
                color: activeType === type ? '#D4A017' : '#888888',
                background: 'transparent',
                letterSpacing: '0.15em',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-24">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
