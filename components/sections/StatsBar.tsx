'use client'
import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 4.9, suffix: '★', label: 'Google Rating', isDecimal: true },
  { value: 20,  suffix: '+', label: 'Years in Business', isDecimal: false },
  { value: 500, suffix: '+', label: 'Projects Completed', isDecimal: false },
  { value: 3,   suffix: '',  label: 'Cities Served', isDecimal: false },
]

function AnimatedNumber({ value, suffix, isDecimal, started }: {
  value: number
  suffix: string
  isDecimal: boolean
  started: boolean
}) {
  const [display, setDisplay] = useState(isDecimal ? '0.0' : '0')

  useEffect(() => {
    if (!started) return
    const duration = 2000
    const start = Date.now()
    const from = 0
    const to = value

    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      const current = from + (to - from) * eased

      if (isDecimal) {
        setDisplay(current.toFixed(1))
      } else {
        setDisplay(Math.floor(current).toString())
      }

      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [started, value, isDecimal])

  return (
    <span>
      {display}{suffix}
    </span>
  )
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-16"
      style={{ background: '#0f0f0f', borderTop: '1px solid #1f1f1f', borderBottom: '1px solid #1f1f1f' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{
                borderRight: i < stats.length - 1 ? '1px solid #1f1f1f' : 'none',
              }}
            >
              <div
                className="font-display text-5xl md:text-7xl leading-none"
                style={{
                  fontFamily: "'PP Neue Machina', sans-serif",
                  fontWeight: 800,
                  color: '#D4A017',
                  letterSpacing: '-0.02em',
                }}
              >
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  started={inView}
                />
              </div>
              <div
                className="mt-3 text-xs uppercase tracking-widest"
                style={{ color: '#888888', letterSpacing: '0.15em' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
