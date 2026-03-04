import Link from 'next/link'
import { userProfile, earningsData, activeContributions, contributionHistory, labs } from '@/lib/mockData'

export default function DashboardPage() {
  return (
    <div className="bg-[#F3F2EF] min-h-screen">
      <div className="max-w-[1128px] mx-auto pt-6 px-3 md:px-4 flex flex-col md:flex-row gap-4">
        {/* Left Column */}
        <div className="w-full md:w-80 md:shrink-0">
          {/* Profile Card */}
          <div className="bg-white border border-[#E0DDD8] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#0A66C2] text-white text-xl font-bold flex items-center justify-center shrink-0">
                {userProfile.initials}
              </div>
              <div>
                <h2 className="font-bold text-lg">{userProfile.name}</h2>
                <p className="text-gray-500 text-sm">{userProfile.headline}</p>
              </div>
            </div>
            <div className="mt-3">
              <span className="inline-block bg-[#FEF3C7] text-[#92400E] rounded-full text-xs px-2 py-1">
                ⭐ Knowledge Marketplace Contributor
              </span>
            </div>
            <div className="border-t border-[#E0DDD8] my-3" />
            <p className="text-sm text-green-600 font-medium">✓ LinkedIn Verified</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {userProfile.expertise.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-600 rounded-full text-xs px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
            <div className="border-t border-[#E0DDD8] my-3" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Active Roles</span>
              <span className="font-semibold">{userProfile.activeRoles}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-600">Total Earned</span>
              <span className="font-semibold text-[#F5A623]">${userProfile.totalEarned.toLocaleString()}</span>
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="bg-white border border-[#E0DDD8] rounded-lg p-4 mt-4">
            <h3 className="font-bold text-base mb-3">Your Impact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Sessions completed</span>
                <span className="font-semibold">22</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total hours contributed</span>
                <span className="font-semibold">44</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">AI labs worked with</span>
                <span className="font-semibold">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg hourly rate</span>
                <span className="font-semibold">$130/hr</span>
              </div>
            </div>
          </div>

          {/* Navigation Card */}
          <div className="bg-white border border-[#E0DDD8] rounded-lg p-4 mt-4">
            <nav className="space-y-2">
              <a href="#contributions" className="block text-sm text-gray-600 hover:text-[#0A66C2]">Active Contributions</a>
              <a href="#earnings" className="block text-sm text-gray-600 hover:text-[#0A66C2]">Earnings History</a>
              <Link href="/" className="block text-sm text-gray-600 hover:text-[#0A66C2]">Available Roles</Link>
              <a href="#" className="block text-sm text-gray-600 hover:text-[#0A66C2]">Settings</a>
            </nav>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 min-w-0">
          {/* Earnings Summary Card */}
          <div className="bg-white border border-[#E0DDD8] rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base">Earnings Summary</h3>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                Next payout: Mar 7
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'This week', value: '$1,240' },
                { label: 'This month', value: '$4,820' },
                { label: 'Total earned', value: '$18,650' },
                { label: 'Avg per session', value: '$130' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-[#F5A623]">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Contributions Table */}
          <div id="contributions" className="bg-white border border-[#E0DDD8] rounded-lg p-4 mb-4">
            <h3 className="font-bold text-base mb-3">Active Contributions</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">Role</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">AI Lab</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">Sessions</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">Hours</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">Earnings</th>
                    <th className="text-left text-xs font-semibold text-gray-500 uppercase py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {activeContributions.map((item) => (
                    <tr key={item.role} className="border-b border-[#E0DDD8]">
                      <td className="py-3 px-4 text-sm font-medium">{item.role}</td>
                      <td className="py-3 px-4 text-sm">
                        <span
                          className="text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: labs[item.lab]?.bgColor,
                            color: labs[item.lab]?.color,
                          }}
                        >
                          {item.lab}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm">{item.sessions}</td>
                      <td className="py-3 px-4 text-sm">{item.hours}</td>
                      <td className="py-3 px-4 text-sm font-semibold text-[#F5A623]">${item.earnings.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded-full">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Earnings Bar Chart */}
          <div id="earnings" className="bg-white border border-[#E0DDD8] rounded-lg p-4 mb-4">
            <h3 className="font-bold text-base mb-3">Earnings History (Last 6 Months)</h3>
            <svg viewBox="0 0 560 220" className="w-full">
              {/* Horizontal grid lines */}
              <line x1="40" y1="20" x2="520" y2="20" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="40" y1="73" x2="520" y2="73" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="40" y1="126" x2="520" y2="126" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="40" y1="180" x2="520" y2="180" stroke="#E5E7EB" strokeWidth="1" />

              {/* Y-axis labels */}
              <text x="35" y="185" textAnchor="end" fontSize="11" fill="#9CA3AF">$0</text>
              <text x="35" y="131" textAnchor="end" fontSize="11" fill="#9CA3AF">$2k</text>
              <text x="35" y="78" textAnchor="end" fontSize="11" fill="#9CA3AF">$4k</text>
              <text x="35" y="24" textAnchor="end" fontSize="11" fill="#9CA3AF">$6k</text>

              {/* Bars */}
              {earningsData.map((d, i) => {
                const barHeight = (d.amount / 6000) * 160
                const x = 60 + i * 80
                const y = 180 - barHeight
                return (
                  <g key={d.month}>
                    <rect x={x} y={y} width="44" height={barHeight} fill="#F5A623" rx="3" />
                    <text x={x + 22} y={200} textAnchor="middle" fontSize="12" fill="#6B7280">{d.month}</text>
                    <text x={x + 22} y={y - 4} textAnchor="middle" fontSize="11" fill="#92400E">
                      ${(d.amount / 1000).toFixed(1)}k
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Contribution History */}
          <div className="bg-white border border-[#E0DDD8] rounded-lg p-4 mb-6">
            <h3 className="font-bold text-base mb-3">Recent Sessions</h3>
            <div className="divide-y divide-[#E0DDD8]">
              {contributionHistory.map((item, i) => (
                <div key={i} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">{item.date}</p>
                    <p className="text-sm font-semibold mt-0.5">{item.role}</p>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full inline-block mt-1"
                      style={{
                        backgroundColor: labs[item.lab]?.bgColor,
                        color: labs[item.lab]?.color,
                      }}
                    >
                      {item.lab}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{item.duration}</p>
                    <p className="text-sm font-bold text-[#F5A623] mt-0.5">${item.amount}</p>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full inline-block mt-1 ${
                        item.status === 'Paid'
                          ? 'bg-green-100 text-green-800'
                          : item.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
