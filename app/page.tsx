'use client'

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import RoleCard from '@/components/RoleCard'
import { roles } from '@/lib/mockData'

const categories = ['All', 'Medical/Healthcare', 'Legal/Finance', 'Engineering/PhD']

const stats = [
  { label: 'Avg pay', value: '$85/hr' },
  { label: 'Active roles', value: '12.4k' },
  { label: 'Daily payouts', value: '$1.2M+' },
  { label: 'Professionals paid', value: '340k' },
]

function DiscoveryFeedInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const q = searchParams.get('q') || ''
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('priority')

  const baseFiltered = selectedCategory === 'All'
    ? roles
    : roles.filter((r) => r.category === selectedCategory)

  const searchFiltered = q
    ? baseFiltered.filter(
        (r) =>
          r.title.toLowerCase().includes(q.toLowerCase()) ||
          r.description.toLowerCase().includes(q.toLowerCase())
      )
    : baseFiltered

  const filteredRoles = [...searchFiltered].sort((a, b) => {
    if (sortBy === 'newest') return -1
    if (sortBy === 'trending') return b.totalHired - a.totalHired
    if (sortBy === 'mostpay') return b.payMax - a.payMax
    return 0
  })

  const displayRoles = sortBy === 'newest' ? [...searchFiltered].reverse() : filteredRoles

  return (
    <div className="max-w-[1128px] mx-auto pt-4 px-3 md:px-4 flex gap-4">
      <div className="hidden md:block"><LeftSidebar /></div>

      {/* Main Feed */}
      <main className="flex-1 min-w-0 md:max-w-[540px]">
        {/* Stats Bar */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-3 md:p-4 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[320px]">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex items-center">
                {i > 0 && <div className="w-px h-8 bg-[#E0DDD8] mr-3 md:mr-4" />}
                <div className="text-center px-1">
                  <p className="text-[#666] text-[10px] md:text-xs whitespace-nowrap">{stat.label}</p>
                  <p className="text-[#F5A623] text-base md:text-lg font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="roles">
          {/* Search result banner */}
          {q && (
            <div className="flex items-center justify-between bg-[#EEF3F8] rounded-lg px-4 py-2 mt-4">
              <span className="text-sm text-[#191919]">
                Search results for: <strong>{q}</strong>
              </span>
              <button
                onClick={() => router.push('/')}
                className="text-[#0A66C2] text-sm font-semibold hover:underline"
              >
                Clear ×
              </button>
            </div>
          )}

          {/* Category Filter Chips */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0A66C2] text-white border-[#0A66C2]'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-[#F3F2EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Trending Roles Header */}
          <div className="flex items-center justify-between mt-4 mb-3">
            <h2 className="text-lg font-bold text-[#191919]">Trending Roles</h2>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs border border-[#E0DDD8] rounded-full px-3 py-1.5 bg-white text-[#666] focus:outline-none focus:ring-1 focus:ring-[#0A66C2] cursor-pointer"
              >
                <option value="priority">Priority</option>
                <option value="newest">Newest</option>
                <option value="trending">Trending</option>
                <option value="mostpay">Most Pay</option>
              </select>
              <span className="text-xs text-[#666]">12,400 open positions</span>
            </div>
          </div>

          {/* Role Cards List */}
          <div className="flex flex-col gap-3">
            {displayRoles.map((role) => (
              <RoleCard key={role.id} {...role} />
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-6 mt-4 mb-8">
          <h2 className="text-lg font-bold text-[#191919] mb-4">How it works</h2>
          <div className="grid grid-cols-3 gap-4">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center mx-auto text-sm font-bold">
                1
              </div>
              <h3 className="font-bold text-sm text-[#191919] mt-3">Create Profile</h3>
              <p className="text-xs text-[#666] mt-1">
                Verify your credentials via your LinkedIn profile. No new account needed.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center mx-auto text-sm font-bold">
                2
              </div>
              <h3 className="font-bold text-sm text-[#191919] mt-3">Match to Roles</h3>
              <p className="text-xs text-[#666] mt-1">
                Our AI matches your expertise to the highest-paying available roles.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center mx-auto text-sm font-bold">
                3
              </div>
              <h3 className="font-bold text-sm text-[#191919] mt-3">Get Paid</h3>
              <p className="text-xs text-[#666] mt-1">
                Accept sessions and complete work async. Weekly payouts to your bank account.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="hidden lg:block"><RightSidebar /></div>
    </div>
  )
}

export default function DiscoveryFeed() {
  return (
    <Suspense fallback={<div className="max-w-[1128px] mx-auto pt-4 px-4">Loading...</div>}>
      <DiscoveryFeedInner />
    </Suspense>
  )
}
