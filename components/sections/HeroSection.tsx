'use client'
import React, { useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface Ember {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  phase: number
  life: number
}

function FireCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let embers: Ember[] = []

    const COLORS = [
      '#D4A017', '#D4A017', '#D4A017',
      '#ff8c00', '#ff6b35', '#ff4500',
      '#ffa500', '#ffb347',
    ]

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const spawnAt = (y: number): Ember => ({
      x: Math.random() * canvas.width,
      y,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(Math.random() * 1.8 + 0.4),
      size: Math.random() * 2.2 + 0.4,
      opacity: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
      life: 0,
    })

    // Seed embers across the full canvas height
    for (let i = 0; i < 160; i++) {
      const e = spawnAt(Math.random() * canvas.height)
      e.opacity = Math.random() * 0.7
      e.life = Math.random()
      embers.push(e)
    }

    let frame = 0
    const tick = () => {
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Solid dark bg
      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Ambient heat glow — bottom 40%
      const heatGrad = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height)
      heatGrad.addColorStop(0, 'rgba(0,0,0,0)')
      heatGrad.addColorStop(0.6, 'rgba(160,50,0,0.05)')
      heatGrad.addColorStop(1, 'rgba(200,70,0,0.12)')
      ctx.fillStyle = heatGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Subtle radial center glow (like heat shimmer behind title)
      const cx = canvas.width / 2
      const cy = canvas.height / 2
      const radGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.45)
      radGrad.addColorStop(0, 'rgba(212,160,23,0.03)')
      radGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = radGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const t = Date.now() / 1000

      // Spawn new embers each frame
      if (embers.length < 200 && frame % 2 === 0) {
        embers.push(spawnAt(canvas.height + 5))
      }

      embers = embers.filter((e) => {
        e.life += 0.004
        e.y += e.vy
        e.x += e.vx + Math.sin(t * 0.9 + e.phase) * 0.25

        // Fade in at bottom, fade out at top
        const heightRatio = 1 - e.y / canvas.height
        if (heightRatio < 0.12) {
          e.opacity = Math.min(e.opacity + 0.025, (heightRatio / 0.12) * 0.85)
        } else if (heightRatio > 0.80) {
          e.opacity = Math.max(0, e.opacity - 0.018)
        } else {
          e.opacity = Math.min(e.opacity + 0.008, 0.85)
        }

        if (e.y < -10 || e.opacity <= 0.005) return false

        ctx.save()
        ctx.globalAlpha = e.opacity
        ctx.beginPath()
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2)
        ctx.fillStyle = e.color
        ctx.shadowBlur = e.size * 5
        ctx.shadowColor = e.color
        ctx.fill()
        ctx.restore()

        return true
      })

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  )
}

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', background: '#0a0a0a' }}
    >
      {/* Ember canvas */}
      <FireCanvas />

      {/* Bottom heat line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, #D4A017 25%, #ff4500 50%, #D4A017 75%, transparent 100%)',
          zIndex: 5,
          opacity: 0.6,
        }}
      />

      {/* Top edge line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: '#1f1f1f',
          zIndex: 5,
        }}
      />

      {/* Content */}
      <div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
        style={{ pointerEvents: 'none' }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <div style={{ width: '30px', height: '1px', background: '#D4A017' }} />
          <span
            className="text-xs uppercase tracking-[0.35em]"
            style={{ color: '#D4A017' }}
          >
            Stoney Creek, Ontario · Est. 2004
          </span>
          <div style={{ width: '30px', height: '1px', background: '#D4A017' }} />
        </motion.div>

        {/* Main heading — two lines */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            fontFamily: "'PP Neue Machina', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(3.2rem, 9.5vw, 10rem)',
            letterSpacing: '-0.03em',
            color: '#ffffff',
            lineHeight: 0.88,
            marginBottom: '0.15em',
          }}
        >
          ULTIMATE
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          style={{
            fontFamily: "'PP Neue Machina', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(3.2rem, 9.5vw, 10rem)',
            letterSpacing: '-0.03em',
            color: '#D4A017',
            lineHeight: 0.88,
            marginBottom: '0.6em',
          }}
        >
          FIRE PROTECTION
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-xs uppercase tracking-[0.2em] max-w-sm mb-10"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          Commercial sprinkler & fire suppression systems<br />
          Hamilton · Kitchener · Toronto
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="flex items-center gap-4"
          style={{ pointerEvents: 'auto' }}
        >
          <Link
            href="/projects"
            className="px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300"
            style={{ background: '#D4A017', color: '#0a0a0a' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#ff8c00' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#D4A017' }}
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300"
            style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.65)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#D4A017'
              e.currentTarget.style.color = '#D4A017'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.65)'
            }}
          >
            Get a Quote
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{ pointerEvents: 'none' }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Scroll
        </span>
        <ChevronDown size={13} style={{ color: 'rgba(255,255,255,0.2)' }} />
      </motion.div>
    </section>
  )
}
