'use client'

import { useState } from 'react'
import Link from 'next/link'
import ApplyModal from '@/components/ApplyModal'

interface RoleCardProps {
  id: string
  title: string
  lab: string
  payMin: number
  payMax: number
  category: string
  description: string
  hired: number
  credential: string
  compact?: boolean
}

export default function RoleCard({
  id,
  title,
  lab,
  payMin,
  payMax,
  category,
  description,
  hired,
  credential,
  compact = false,
}: RoleCardProps) {
  const [modalOpen, setModalOpen] = useState(false)

  if (compact) {
    return (
      <>
        <Link
          href={`/roles/${id}`}
          className="block bg-white rounded-lg border border-[#E0DDD8] hover:shadow-md transition-shadow p-3"
        >
          <h3 className="font-bold text-[#191919] text-sm">{title}</h3>
          <span className="inline-block mt-1.5 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
            ${payMin}–${payMax}/hr
          </span>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F3F2EF] text-[#666]">
              {category}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-[11px] text-[#666]">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="#666">
              <path d="M8 1a5 5 0 00-5 5c0 2.12 1.31 3.93 3.17 4.67L5.5 15l2.5-1.5L10.5 15l-.67-4.33A5 5 0 008 1zm0 7.5A2.5 2.5 0 118 3.5a2.5 2.5 0 010 5z" />
            </svg>
            <span>{credential}</span>
          </div>
          <button
            className="mt-3 bg-[#0A66C2] text-white font-semibold rounded-full hover:bg-[#004182] transition-colors text-xs px-4 py-1.5"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setModalOpen(true)
            }}
          >
            Apply
          </button>
        </Link>
        <ApplyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} roleTitle={title} payMin={payMin} payMax={payMax} />
      </>
    )
  }

  // Horizontal row layout (Mercor-style)
  return (
    <>
      <Link
        href={`/roles/${id}`}
        className="block bg-white rounded-lg border border-[#E0DDD8] hover:shadow-md transition-shadow p-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          {/* Left: role info */}
          <div className="flex-1 min-w-0">
            {/* Row 1: hired + category */}
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="text-[12px] text-[#666]">{hired} hired recently</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F3F2EF] text-[#666]">
                {category}
              </span>
            </div>

            {/* Row 2: role title */}
            <h3 className="font-bold text-[17px] text-[#191919] leading-snug">{title}</h3>

            {/* Row 3: description */}
            <p className="text-[13px] text-[#666] mt-1 line-clamp-1">{description}</p>

            {/* Row 4: credential chip */}
            <div className="flex items-center gap-1 mt-2 text-[11px] text-[#666]">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="#666">
                <path d="M8 1a5 5 0 00-5 5c0 2.12 1.31 3.93 3.17 4.67L5.5 15l2.5-1.5L10.5 15l-.67-4.33A5 5 0 008 1zm0 7.5A2.5 2.5 0 118 3.5a2.5 2.5 0 010 5z" />
              </svg>
              <span className="px-2 py-0.5 rounded-full bg-[#F3F2EF]">{credential}</span>
            </div>
          </div>

          {/* Right: pay + CTA */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 flex-shrink-0">
            <span className="text-xl font-bold text-[#F5A623]">
              ${payMin}–${payMax}/hr
            </span>
            <button
              className="bg-[#0A66C2] text-white font-semibold text-sm rounded-full px-5 py-2 hover:bg-[#004182] transition-colors"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setModalOpen(true)
              }}
            >
              Apply →
            </button>
          </div>
        </div>
      </Link>
      <ApplyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} roleTitle={title} payMin={payMin} payMax={payMax} />
    </>
  )
}
