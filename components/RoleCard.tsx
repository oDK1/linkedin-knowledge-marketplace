import Link from 'next/link'
import { labs } from '@/lib/mockData'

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
  const labInfo = labs[lab]

  return (
    <Link
      href={`/roles/${id}`}
      className={`block bg-white rounded-lg border border-[#E0DDD8] hover:shadow-md transition-shadow ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      {/* Lab badge */}
      <span
        className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full mb-2"
        style={{ backgroundColor: labInfo?.bgColor, color: labInfo?.color }}
      >
        {lab}
      </span>

      {/* Role title */}
      <h3 className={`font-bold text-[#191919] ${compact ? 'text-sm' : 'text-base'}`}>
        {title}
      </h3>

      {/* Pay range chip */}
      <span className="inline-block mt-1.5 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
        ${payMin}–${payMax}/hr
      </span>

      {/* Description */}
      {!compact && (
        <p className="text-xs text-[#666] mt-2 line-clamp-2">{description}</p>
      )}

      {/* Category tag */}
      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F3F2EF] text-[#666]">
          {category}
        </span>
      </div>

      {/* Credential */}
      <div className="flex items-center gap-1 mt-2 text-[11px] text-[#666]">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="#666">
          <path d="M8 1a5 5 0 00-5 5c0 2.12 1.31 3.93 3.17 4.67L5.5 15l2.5-1.5L10.5 15l-.67-4.33A5 5 0 008 1zm0 7.5A2.5 2.5 0 118 3.5a2.5 2.5 0 010 5z" />
        </svg>
        <span>{credential}</span>
      </div>

      {/* Social proof */}
      <p className="text-[11px] text-[#666] mt-1.5">
        {hired} hired recently
      </p>

      {/* Apply button */}
      <button
        className={`mt-3 bg-[#0A66C2] text-white font-semibold rounded-full hover:bg-[#004182] transition-colors ${
          compact ? 'text-xs px-4 py-1.5' : 'text-sm w-full py-2'
        }`}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
      >
        Apply
      </button>
    </Link>
  )
}
