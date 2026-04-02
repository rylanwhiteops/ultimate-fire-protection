'use client'
import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Copy, Check } from 'lucide-react'

const contactInfo = {
  company: 'Ultimate Fire Protection',
  phone: '(905) 664-0061',
  email: 'brett@ultimatefire.ca',
  address: '590 South Service Rd, Stoney Creek, ON L8E 2W1',
  licence: 'PLACEHOLDER: Add TSSA/Ontario licence number when confirmed',
  hours: 'Mon–Fri 7am–5pm | 24/7 Emergency',
  serviceArea: 'Hamilton, Kitchener, Toronto and surrounding areas',
}

function CopyField({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="flex items-start gap-4 p-5 rounded-lg group cursor-pointer transition-colors duration-200"
      style={{ border: '1px solid #1f1f1f', background: '#0f0f0f' }}
      onClick={handleCopy}
    >
      <Icon size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#D4A017' }} />
      <div className="flex-1 min-w-0">
        <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#888888' }}>
          {label}
        </span>
        <span className="text-sm text-white break-all">{value}</span>
      </div>
      <button className="flex-shrink-0 mt-0.5" aria-label="Copy">
        {copied ? (
          <Check size={14} style={{ color: '#D4A017' }} />
        ) : (
          <Copy size={14} style={{ color: '#444444' }} className="group-hover:text-white transition-colors" />
        )}
      </button>
    </div>
  )
}

export default function ContactPage() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', paddingTop: '120px' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">
        {/* Header */}
        <div className="mb-16">
          <span className="text-xs uppercase tracking-widest block mb-4" style={{ color: '#D4A017' }}>
            Get In Touch
          </span>
          <h1
            className="font-display text-5xl md:text-7xl mb-4"
            style={{ fontFamily: "'PP Neue Machina', sans-serif", fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}
          >
            Contact Us
          </h1>
          <p className="text-base" style={{ color: '#888888' }}>
            Ready to discuss your project? Reach out and we'll respond promptly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left — contact details */}
          <div className="flex flex-col gap-4">
            <CopyField label="Phone" value={contactInfo.phone} icon={Phone} />
            <CopyField label="Email" value={contactInfo.email} icon={Mail} />
            <CopyField label="Address" value={contactInfo.address} icon={MapPin} />

            <div
              className="p-5 rounded-lg"
              style={{ border: '1px solid #1f1f1f', background: '#0f0f0f' }}
            >
              <Clock size={18} className="mb-3" style={{ color: '#D4A017' }} />
              <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#888888' }}>
                Hours
              </span>
              <span className="text-sm text-white">{contactInfo.hours}</span>
            </div>

            <div
              className="p-5 rounded-lg"
              style={{ border: '1px solid #1f1f1f', background: '#0f0f0f' }}
            >
              <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#888888' }}>
                Service Area
              </span>
              <span className="text-sm text-white">{contactInfo.serviceArea}</span>
            </div>

            <div
              className="p-5 rounded-lg"
              style={{ border: '1px solid #1f1f1f', background: '#0f0f0f' }}
            >
              <span className="text-xs uppercase tracking-widest block mb-1" style={{ color: '#888888' }}>
                Licence
              </span>
              <span className="text-sm" style={{ color: '#555' }}>{contactInfo.licence}</span>
            </div>

            {/* MAPS SLOT: Google Maps embed — 590 South Service Rd, Stoney Creek, ON L8E 2W1 */}
            <div
              className="w-full rounded-lg flex items-center justify-center mt-2"
              style={{ height: '200px', background: '#111111', border: '1px solid #1f1f1f' }}
            >
              <span className="text-xs font-mono" style={{ color: '#444444' }}>
                [ Google Maps — 590 South Service Rd, Stoney Creek ON ]
              </span>
            </div>
          </div>

          {/* Right — GHL form */}
          <div
            className="rounded-lg overflow-hidden"
            style={{ border: '1px solid #1f1f1f', background: '#0f0f0f', minHeight: '600px' }}
          >
            {/*
              GHL FORM SLOT
              GHL Dashboard → Sites → Forms → [Form] → Embed → Copy iframe src
              Style form in GHL to match: bg #0a0a0a, text white, button gold #D4A017
            */}
            <iframe
              src="YOUR_GHL_FORM_EMBED_URL_HERE"
              style={{ width: '100%', minHeight: '600px', border: 'none', background: 'transparent', display: 'block' }}
              title="Contact Form"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
