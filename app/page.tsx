'use client'

import { useState } from 'react'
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

export default function DiscoveryFeed() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredRoles =
    selectedCategory === 'All'
      ? roles
      : roles.filter((r) => r.category === selectedCategory)

  return (
    <div className="max-w-[1128px] mx-auto pt-4 px-4 flex gap-4">
      <LeftSidebar />

      {/* Main Feed */}
      <main className="flex-1 min-w-0 max-w-[540px]">
        {/* Stats Bar */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-4 flex items-center justify-between">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && <div className="w-px h-8 bg-[#E0DDD8] mr-4" />}
              <div className="text-center">
                <p className="text-[#666] text-xs">{stat.label}</p>
                <p className="text-[#F5A623] text-lg font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Hero Banner */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-6 mt-2">
          <h1 className="text-xl font-bold text-[#191919] leading-snug">
            Earn from your expertise. Help build better AI.
          </h1>
          <p className="text-sm text-[#666] mt-2">
            Join 340,000+ professionals contributing domain knowledge to leading AI labs. Get paid weekly.
          </p>
          <div className="flex gap-3 mt-4">
            <button className="bg-[#0A66C2] text-white font-semibold text-sm rounded-full px-4 py-2 hover:bg-[#004182] transition-colors">
              Get started
            </button>
            <button className="border border-[#0A66C2] text-[#0A66C2] font-semibold text-sm rounded-full px-4 py-2 hover:bg-[#EEF3F8] transition-colors">
              Browse roles
            </button>
          </div>
        </div>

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
          <span className="text-xs text-[#666]">12,400 open positions</span>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-3 gap-3">
          {filteredRoles.map((role) => (
            <RoleCard key={role.id} {...role} compact />
          ))}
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

      <RightSidebar />
    </div>
  )
}
