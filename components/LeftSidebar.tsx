import Link from 'next/link'

export default function LeftSidebar() {
  return (
    <aside className="w-[225px] flex-shrink-0">
      <div className="bg-white rounded-lg border border-[#E0DDD8] overflow-hidden">
        {/* Banner */}
        <div className="h-14 bg-gradient-to-r from-[#0A66C2] to-[#004182]" />

        {/* Avatar */}
        <div className="flex justify-center -mt-8">
          <div className="w-16 h-16 rounded-full bg-[#0A66C2] border-2 border-white flex items-center justify-center text-white text-xl font-bold">
            DL
          </div>
        </div>

        {/* Name & headline */}
        <div className="text-center px-4 mt-2 pb-3 border-b border-[#E0DDD8]">
          <h3 className="text-sm font-semibold text-[#191919]">Daeki Lee</h3>
          <p className="text-xs text-[#666] mt-0.5 leading-snug">
            Senior BD Manager | AI & Enterprise
          </p>
          <p className="text-xs text-[#666] mt-1">500+ connections</p>
        </div>

        {/* Stats */}
        <div className="px-3 py-2 border-b border-[#E0DDD8]">
          <div className="flex justify-between items-center text-xs py-1">
            <span className="text-[#666]">Profile viewers</span>
            <span className="text-[#0A66C2] font-semibold">142</span>
          </div>
          <div className="flex justify-between items-center text-xs py-1">
            <span className="text-[#666]">Post impressions</span>
            <span className="text-[#0A66C2] font-semibold">3.2k</span>
          </div>
        </div>

        {/* Knowledge Marketplace link */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-3 py-2.5 hover:bg-[#F3F2EF] transition-colors border-b border-[#E0DDD8]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2">
            <path d="M15.5 2H8.5L2 9h20zM2 11l10 11L22 11z" />
          </svg>
          <div className="flex-1">
            <span className="text-xs font-semibold text-[#191919] block">Knowledge Marketplace</span>
            <span className="text-xs text-[#F5A623] font-semibold">$18,650 earned</span>
          </div>
        </Link>

        {/* Saved items */}
        <Link
          href="#"
          className="flex items-center gap-2 px-3 py-2.5 hover:bg-[#F3F2EF] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#666">
            <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-4 14H9v-2h6zm2-4H7v-2h10zm0-4H7V7h10z" />
          </svg>
          <span className="text-xs font-semibold text-[#666]">Saved items</span>
        </Link>
      </div>
    </aside>
  )
}
