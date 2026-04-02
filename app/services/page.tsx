import React from 'react'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

const serviceDetails = [
  {
    title: 'Fire Suppression Installation',
    description:
      'Full design-build fire suppression systems for commercial and industrial facilities across Ontario. Wet pipe, dry pipe, pre-action, and deluge systems engineered to code.',
    img: '/images/placeholder.jpg',
    photoSlot: 'service-suppression-install',
    bullets: [
      'Wet pipe, dry pipe, pre-action & deluge systems',
      'Full hydraulic calculations and engineered drawings',
      'Coordination with AHJ and building officials',
      'New construction and retrofit installations',
      'TSSA-compliant system design and installation',
    ],
  },
  {
    title: 'Sprinkler System Design',
    description:
      'Code-compliant sprinkler layout and hydraulic calculations for new construction and retrofit projects across the Hamilton region.',
    img: '/images/placeholder.jpg',
    photoSlot: 'service-sprinkler-design',
    bullets: [
      'NFPA 13 / 13R / 13D compliant design',
      'Hydraulic calculations and flow analysis',
      'AutoCAD drawings and permit submission',
      'Coverage for warehouses, offices, healthcare, residential',
      'Design-build or design-assist delivery',
    ],
  },
  {
    title: 'Inspections & Testing',
    description:
      'Annual, quarterly, and monthly inspections. Full reports and AHJ coordination for certificate of occupancy.',
    img: '/images/placeholder.jpg',
    photoSlot: 'service-inspections-testing',
    bullets: [
      'Annual, quarterly, and monthly inspection schedules',
      'Full written reports and deficiency documentation',
      'AHJ coordination and certificate of occupancy support',
      'Backflow preventer testing and certification',
      'Fire pump testing and flow tests',
    ],
  },
  {
    title: 'Maintenance & Repairs',
    description:
      'Emergency service and scheduled maintenance. Head replacements, pipe repairs, backflow preventer service.',
    img: '/images/placeholder.jpg',
    photoSlot: 'service-maintenance-repairs',
    bullets: [
      '24/7 emergency service response',
      'Sprinkler head replacements and upgrades',
      'Pipe repairs and system modifications',
      'Backflow preventer servicing',
      'Scheduled preventive maintenance programs',
    ],
  },
  {
    title: 'NICO Fire Protection',
    description:
      'Acquired company bringing expanded Ontario coverage and additional certified technicians. Same trusted service, broader reach.',
    img: '/images/placeholder.jpg',
    photoSlot: 'service-nico-fire',
    bullets: [
      'Expanded service territory across Ontario',
      'Additional certified technicians on staff',
      'Continuity of all existing NICO customer relationships',
      'Combined expertise across system types',
      'Unified scheduling and reporting',
    ],
    badge: 'ACQUIRED COMPANY',
  },
]

export default function ServicesPage() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <span className="text-xs uppercase tracking-widest block mb-4" style={{ color: '#D4A017' }}>
            Services
          </span>
          <h1
            className="font-display text-5xl md:text-7xl mb-6"
            style={{ fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}
          >
            What We Do
          </h1>
          <p className="text-base" style={{ color: '#888888', lineHeight: 1.7 }}>
            From design through inspection, we handle every aspect of commercial fire suppression and
            sprinkler systems for facilities across Hamilton, Kitchener, Toronto and surrounding areas.
          </p>
        </div>

        {/* Service blocks */}
        <div className="flex flex-col gap-32 pb-24">
          {serviceDetails.map((service, i) => (
            <div
              key={service.title}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              {/* Image */}
              {/* PHOTO SLOT: service photo */}
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3', background: '#111111' }}>
                <img
                  src={service.img}
                  alt={service.title}
                  data-photo-slot={service.photoSlot}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                {service.badge && (
                  <span
                    className="text-xs uppercase tracking-widest mb-4 inline-block px-3 py-1 border"
                    style={{ color: '#D4A017', borderColor: '#D4A017', borderRadius: '4px' }}
                  >
                    {service.badge}
                  </span>
                )}
                <h2
                  className="font-display text-3xl md:text-4xl mb-4"
                  style={{
                    fontFamily: "'PP Neue Machina', sans-serif",
                    fontWeight: 800,
                    color: '#ffffff',
                    letterSpacing: '-0.02em',
                    borderLeft: '3px solid #D4A017',
                    paddingLeft: '1rem',
                  }}
                >
                  {service.title}
                </h2>
                <p className="mb-6 text-sm leading-relaxed" style={{ color: '#888888' }}>
                  {service.description}
                </p>
                <ul className="flex flex-col gap-3">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#D4A017' }} />
                      <span className="text-sm" style={{ color: '#cccccc' }}>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="mb-24 py-16 px-8 rounded-2xl text-center"
          style={{ background: '#0f0f0f', border: '1px solid #1f1f1f' }}
        >
          <h3
            className="font-display text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800, color: '#ffffff' }}
          >
            Ready to get started?
          </h3>
          <p className="mb-8 text-sm" style={{ color: '#888888' }}>
            Contact us to discuss your project requirements.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 text-sm uppercase tracking-widest font-medium transition-all duration-300"
            style={{
              background: '#D4A017',
              color: '#0a0a0a',
              letterSpacing: '0.2em',
              borderRadius: '4px',
            }}
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  )
}
