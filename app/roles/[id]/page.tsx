'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import RoleCard from '@/components/RoleCard'
import { roles, labs } from '@/lib/mockData'

const reviews = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Cardiologist',
    duration: '3 months',
    text: 'Excellent experience. Work is intellectually stimulating and the pay is exceptional.',
    stars: 5,
  },
  {
    name: 'James Liu, MD',
    role: '',
    duration: '5 months',
    text: "Very flexible scheduling. Anthropic's team is professional and sessions are well-organized.",
    stars: 5,
  },
  {
    name: 'Dr. Maria Santos',
    role: '',
    duration: '2 months',
    text: 'Great way to supplement income. The credential verification was smooth via LinkedIn.',
    stars: 4,
  },
]

type TabKey = 'overview' | 'requirements' | 'about' | 'reviews'

export default function RoleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState<TabKey>('overview')

  const role = roles.find((r) => r.id === id)
  if (!role) {
    return (
      <div className="max-w-[1128px] mx-auto pt-20 px-4 text-center">
        <h1 className="text-2xl font-bold text-[#191919]">Role not found</h1>
        <p className="text-[#666] mt-2">The role you are looking for does not exist.</p>
        <Link href="/" className="text-[#0A66C2] mt-4 inline-block font-semibold">
          Back to Knowledge Marketplace
        </Link>
      </div>
    )
  }

  const labInfo = labs[role.lab]
  const similarRoles = roles.filter((r) => r.id !== role.id).slice(0, 3)

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'requirements', label: 'Requirements' },
    { key: 'about', label: 'About the Lab' },
    { key: 'reviews', label: 'Reviews' },
  ]

  return (
    <div className="max-w-[1128px] mx-auto pt-6 px-4 flex gap-6 items-start pb-12">
      {/* Main Content */}
      <div className="flex-[2] min-w-0">
        {/* Breadcrumb */}
        <nav className="text-sm text-[#666] mb-4">
          <Link href="/" className="hover:text-[#0A66C2] hover:underline">
            Knowledge Marketplace
          </Link>
          <span className="mx-1.5">&rsaquo;</span>
          <span>{role.category}</span>
          <span className="mx-1.5">&rsaquo;</span>
          <span className="text-[#191919]">{role.title}</span>
        </nav>

        {/* Role Header Card */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-6 mb-4">
          <div className="flex items-start gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-[#191919]">{role.title}</h1>
            <span
              className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: labInfo?.bgColor, color: labInfo?.color }}
            >
              {role.lab}
            </span>
            <span className="inline-block text-sm font-bold px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E]">
              ${role.payMin}&ndash;${role.payMax}/hr
            </span>
          </div>
          <p className="text-sm text-[#666] mt-3">
            {role.totalHired} professionals hired for this role &middot; {role.remaining} positions remaining
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] overflow-hidden">
          <div className="flex border-b border-[#E0DDD8]">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 text-sm font-semibold transition-colors relative ${
                  activeTab === tab.key
                    ? 'text-[#0A66C2]'
                    : 'text-[#666] hover:text-[#191919]'
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A66C2]" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && <OverviewTab role={role} />}
            {activeTab === 'requirements' && <RequirementsTab role={role} />}
            {activeTab === 'about' && <AboutTab role={role} labInfo={labInfo} />}
            {activeTab === 'reviews' && <ReviewsTab />}
          </div>
        </div>
      </div>

      {/* Sticky Sidebar */}
      <div className="flex-[1] sticky top-20 space-y-4">
        {/* CTA Card */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-5">
          <div className="mb-4">
            <span className="text-2xl font-bold text-[#92400E]">
              ${role.payMin}&ndash;${role.payMax}
            </span>
            <span className="text-[#666] text-base">/hr</span>
          </div>

          <button className="bg-[#0A66C2] text-white w-full py-3 text-base font-semibold rounded-full hover:bg-[#004182] transition-colors">
            Apply Now
          </button>
          <button className="w-full py-2.5 text-sm font-semibold rounded-full border border-[#0A66C2] text-[#0A66C2] mt-2 hover:bg-[#EEF3F8] transition-colors">
            Save role
          </button>

          <hr className="my-4 border-[#E0DDD8]" />

          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-semibold text-[#191919] mb-1">How you&apos;ll be paid</h4>
              <p className="text-[#666]">Weekly bank transfer, typically Fridays. Minimum payout $500.</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#191919] mb-1">Data privacy</h4>
              <p className="text-[#666]">
                Your work is anonymized. Subject to NDA. {role.lab} does not use patient data.
              </p>
            </div>
          </div>
        </div>

        {/* Similar Roles */}
        <div className="bg-white rounded-lg border border-[#E0DDD8] p-4">
          <h3 className="font-semibold text-[#191919] mb-3">Similar Roles</h3>
          <div className="space-y-3">
            {similarRoles.map((r) => (
              <RoleCard key={r.id} {...r} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Tab Content Components ---- */

function OverviewTab({ role }: { role: (typeof roles)[number] }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[#191919] mb-3">What you&apos;ll do</h3>
        <ul className="space-y-2">
          {role.whatYoullDo.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[#333]">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0A66C2] flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InfoRow
          icon={<ClockIcon />}
          label="Session format"
          value={role.sessionFormat}
        />
        <InfoRow
          icon={<CalendarIcon />}
          label="Estimated hours"
          value={`${role.hoursPerWeek} hrs/week`}
        />
        <InfoRow
          icon={<RocketIcon />}
          label="Start date"
          value="Rolling — begin within 7 days of acceptance"
        />
      </div>
    </div>
  )
}

function RequirementsTab({ role }: { role: (typeof roles)[number] }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[#191919] mb-3">Required Credentials</h3>
        <div className="space-y-2">
          {role.requirements.map((req, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-[#333]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#16A34A">
                <path d="M8 1a7 7 0 110 14A7 7 0 018 1zm3.36 4.65a.75.75 0 00-1.06 0L7.25 8.7 5.7 7.15a.75.75 0 10-1.06 1.06l2.08 2.08a.75.75 0 001.06 0l3.58-3.58a.75.75 0 000-1.06z" />
              </svg>
              {req}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-[#191919] mb-3">Preferred Specialties</h3>
        <div className="flex flex-wrap gap-2">
          {role.specialties.map((s, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm rounded-full bg-[#EEF3F8] text-[#0A66C2] font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-[#EEF3F8] rounded-lg">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2" className="flex-shrink-0 mt-0.5">
          <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-[#191919]">LinkedIn verification required</p>
          <p className="text-sm text-[#666] mt-0.5">
            Your credentials are automatically verified via your LinkedIn profile.
          </p>
        </div>
      </div>
    </div>
  )
}

function AboutTab({
  role,
  labInfo,
}: {
  role: (typeof roles)[number]
  labInfo: { color: string; bgColor: string; description: string }
}) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-lg font-semibold text-[#191919]">{role.lab}</h3>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: labInfo.bgColor, color: labInfo.color }}
          >
            AI Lab
          </span>
        </div>
        <p className="text-sm text-[#333] leading-relaxed">{labInfo.description}</p>
      </div>

      <div>
        <h4 className="font-semibold text-[#191919] mb-2">Data usage</h4>
        <p className="text-sm text-[#666] leading-relaxed">
          Your contributions train {role.lab}&apos;s AI models to improve accuracy in your domain.
          All data is used exclusively for model training and evaluation.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-[#191919] mb-2">Confidentiality</h4>
        <p className="text-sm text-[#666] leading-relaxed">
          NDA required prior to starting. No patient/client data is ever used. All submissions are
          anonymized and stored securely.
        </p>
      </div>
    </div>
  )
}

function ReviewsTab() {
  return (
    <div className="space-y-4">
      {reviews.map((review, i) => (
        <div key={i} className="border border-[#E0DDD8] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-semibold text-sm text-[#191919]">{review.name}</span>
              {review.role && (
                <span className="text-sm text-[#666]">, {review.role}</span>
              )}
              <span className="text-sm text-[#666]"> &middot; {review.duration}</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <svg
                  key={j}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill={j < review.stars ? '#F5A623' : '#D1D5DB'}
                >
                  <path d="M8 1.5l1.85 4.1L14.5 6l-3.25 3 .85 4.5L8 11.25 3.9 13.5l.85-4.5L1.5 6l4.65-.4z" />
                </svg>
              ))}
            </div>
          </div>
          <p className="text-sm text-[#333] leading-relaxed">&ldquo;{review.text}&rdquo;</p>
        </div>
      ))}
    </div>
  )
}

/* ---- Small helper components ---- */

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-[#FAFAFA] rounded-lg">
      <span className="text-[#666] mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-[#666]">{label}</p>
        <p className="text-sm font-medium text-[#191919]">{value}</p>
      </div>
    </div>
  )
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  )
}

function RocketIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  )
}
