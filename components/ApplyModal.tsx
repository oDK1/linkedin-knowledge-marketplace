'use client'

import { useState } from 'react'

interface ApplyModalProps {
  isOpen: boolean
  onClose: () => void
  roleTitle: string
  payMin: number
  payMax: number
}

export default function ApplyModal({ isOpen, onClose, roleTitle, payMin, payMax }: ApplyModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', linkedin: '' })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', linkedin: '' })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={handleClose}>
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-[#666] hover:text-[#191919] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.3 5.71a1 1 0 00-1.41 0L12 10.59 7.11 5.7A1 1 0 005.7 7.11L10.59 12 5.7 16.89a1 1 0 001.41 1.41L12 13.41l4.89 4.89a1 1 0 001.41-1.41L13.41 12l4.89-4.89a1 1 0 000-1.4z" />
          </svg>
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="mb-5">
              <h2 className="text-xl font-bold text-[#191919]">Apply for this role</h2>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-base font-semibold text-[#191919]">{roleTitle}</span>
                <span className="text-sm font-bold px-3 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
                  ${payMin}–${payMax}/hr
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#191919] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Dr. Jane Smith"
                  className="w-full border border-[#E0DDD8] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#191919] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@hospital.org"
                  className="w-full border border-[#E0DDD8] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#191919] mb-1">LinkedIn Profile URL</label>
                <input
                  type="url"
                  required
                  value={form.linkedin}
                  onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full border border-[#E0DDD8] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0A66C2] text-white font-semibold py-3 rounded-full hover:bg-[#004182] transition-colors mt-2"
              >
                Start Application
              </button>
            </form>
          </>
        ) : (
          /* Success state */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DCFCE7] flex items-center justify-center mx-auto mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#16A34A">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#191919] mb-2">Application submitted!</h3>
            <p className="text-sm text-[#666] leading-relaxed">
              We&apos;ll review your LinkedIn credentials and reach out within 2 business days.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 bg-[#0A66C2] text-white font-semibold py-2.5 px-8 rounded-full hover:bg-[#004182] transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
