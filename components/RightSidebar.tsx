'use client'

import { useState } from 'react'

export default function RightSidebar() {
  const newsItems = [
    { title: 'AI labs compete for expert data', time: '2h ago', readers: '4,521' },
    { title: 'Knowledge economy grows 40% YoY', time: '4h ago', readers: '3,187' },
    { title: 'Anthropic raises $4B Series D', time: '6h ago', readers: '8,934' },
    { title: 'Healthcare AI market hits $45B', time: '8h ago', readers: '2,654' },
    { title: 'OpenAI expands RLHF program', time: '12h ago', readers: '5,102' },
  ]

  const excerpts: Record<string, string> = {
    'AI labs compete for expert data': 'Major AI labs are paying premium rates for verified expert annotations to improve model quality in specialized domains.',
    'Knowledge economy grows 40% YoY': 'The market for paid expert consultations and knowledge work has reached $280B globally, driven by AI training demand.',
    'Anthropic raises $4B Series D': 'Anthropic secured $4B in funding to expand safety research and scale its Claude model family.',
    'Healthcare AI market hits $45B': 'Healthcare AI adoption accelerates as hospitals deploy diagnostic tools trained on physician-annotated datasets.',
    'OpenAI expands RLHF program': 'OpenAI is expanding its Reinforcement Learning from Human Feedback program to cover 12 new professional domains.',
  }

  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  return (
    <aside className="w-[300px] flex-shrink-0">
      {/* LinkedIn News */}
      <div className="bg-white rounded-lg border border-[#E0DDD8] overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <h3 className="text-base font-bold text-[#191919]">LinkedIn News</h3>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="#666">
            <path d="M8 1a7 7 0 107 7 7 7 0 00-7-7zm1 11H7V7h2zm0-6H7V4h2z" />
          </svg>
        </div>
        <ul className="pb-2">
          {newsItems.map((item) => (
            <li key={item.title}>
              <button
                className="w-full text-left px-4 py-1.5 hover:bg-[#F3F2EF] transition-colors"
                onClick={() => setExpandedItem(expandedItem === item.title ? null : item.title)}
              >
                <div className="flex items-start gap-2">
                  <span className="text-[#191919] mt-1.5 w-1 h-1 rounded-full bg-[#191919] flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#191919] leading-snug">{item.title}</p>
                    <p className="text-[11px] text-[#666]">{item.time} &middot; {item.readers} readers</p>
                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        expandedItem === item.title ? 'max-h-20 mt-1.5' : 'max-h-0'
                      }`}
                    >
                      <p className="text-[11px] text-[#666] leading-relaxed">{excerpts[item.title]}</p>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Ad */}
      <div className="bg-white rounded-lg border border-[#E0DDD8] overflow-hidden mt-2">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-[#666]">Promoted</span>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="#666">
              <circle cx="2" cy="8" r="1.5" />
              <circle cx="8" cy="8" r="1.5" />
              <circle cx="14" cy="8" r="1.5" />
            </svg>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded bg-[#F3E8FF] flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#6B21A8">
                <path d="M15.5 2H8.5L2 9h20zM2 11l10 11L22 11z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#191919]">Claude for Enterprise</p>
              <p className="text-[11px] text-[#666] mt-0.5">AI that understands your domain. Build safer, more capable AI with expert knowledge.</p>
            </div>
          </div>
          <button className="mt-3 w-full border border-[#0A66C2] text-[#0A66C2] text-xs font-semibold rounded-full py-1.5 hover:bg-[#EEF3F8] transition-colors">
            Learn more
          </button>
        </div>
      </div>

      {/* Footer links */}
      <div className="mt-2 px-4 py-3">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#666]">
          <span>About</span>
          <span>Accessibility</span>
          <span>Help Center</span>
          <span>Privacy & Terms</span>
          <span>Ad Choices</span>
          <span>Advertising</span>
          <span>Business Services</span>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0A66C2" width="16" height="16">
            <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
          </svg>
          <span className="text-[11px] text-[#666]">LinkedIn Corporation &copy; 2026</span>
        </div>
      </div>
    </aside>
  )
}
