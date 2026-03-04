'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavBar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Home', icon: HomeIcon },
    { href: '#', label: 'My Network', icon: NetworkIcon },
    { href: '#', label: 'Jobs', icon: JobsIcon },
    { href: '/', label: 'Knowledge Marketplace', icon: MarketplaceIcon, highlight: true },
    { href: '#', label: 'Messaging', icon: MessagingIcon },
    { href: '#', label: 'Notifications', icon: NotificationsIcon, badge: 3 },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E0DDD8]">
      <div className="max-w-[1128px] mx-auto flex items-center justify-between px-4 h-[52px]">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0A66C2" width="34" height="34">
              <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
            </svg>
          </Link>
          <div className="relative ml-2 hidden lg:block">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M14.56 12.44L11.3 9.18a5.51 5.51 0 10-2.12 2.12l3.26 3.26a1.5 1.5 0 102.12-2.12zM3 6.5A3.5 3.5 0 116.5 10 3.5 3.5 0 013 6.5z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="bg-[#EEF3F8] rounded pl-9 pr-3 py-1.5 text-sm w-[280px] focus:outline-none focus:ring-1 focus:ring-[#0A66C2] placeholder-[#666]"
            />
          </div>
        </div>

        <div className="flex items-center">
          {navItems.map((item) => {
            const isActive = item.href !== '#' && pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex flex-col items-center justify-center px-3 h-[52px] relative group min-w-[80px] ${
                  item.highlight
                    ? 'text-[#0A66C2]'
                    : isActive
                    ? 'text-black'
                    : 'text-[#666]'
                }`}
              >
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black" />
                )}
                <span className="relative">
                  <item.icon />
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 bg-[#CC1016] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span className={`text-[11px] mt-0.5 whitespace-nowrap ${item.highlight ? 'font-semibold' : ''}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}

          <div className="border-l border-[#E0DDD8] h-6 mx-1" />

          <button className="flex flex-col items-center justify-center px-3 h-[52px] text-[#666] min-w-[80px]">
            <div className="w-6 h-6 rounded-full bg-[#0A66C2] flex items-center justify-center text-white text-[10px] font-bold">
              DL
            </div>
            <span className="text-[11px] mt-0.5 flex items-center gap-0.5">
              Me <ChevronDown />
            </span>
          </button>

          <button className="flex flex-col items-center justify-center px-3 h-[52px] text-[#666] min-w-[60px]">
            <GridIcon />
            <span className="text-[11px] mt-0.5">Work</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

function HomeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7z" />
    </svg>
  )
}

function NetworkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 16v6H3v-6a3 3 0 013-3h3a3 3 0 013 3zm5.5-3A3.5 3.5 0 1014 9.5a3.5 3.5 0 003.5 3.5zm1 2h-2a2.5 2.5 0 00-2.5 2.5V22h7v-4.5a2.5 2.5 0 00-2.5-2.5zM7.5 2A4.5 4.5 0 1012 6.5 4.49 4.49 0 007.5 2z" />
    </svg>
  )
}

function JobsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17 6V5a3 3 0 00-3-3h-4a3 3 0 00-3 3v1H2v4a3 3 0 003 3h14a3 3 0 003-3V6zM9 5a1 1 0 011-1h4a1 1 0 011 1v1H9zm10 9a4 4 0 003-1.38V17a3 3 0 01-3 3H5a3 3 0 01-3-3v-4.38A4 4 0 005 14z" />
    </svg>
  )
}

function MarketplaceIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 2H8.5L2 9h20zM2 11l10 11L22 11z" />
    </svg>
  )
}

function MessagingIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7zm-8 8.5A1.5 1.5 0 119.5 11 1.5 1.5 0 018 12.5zm4 0a1.5 1.5 0 111.5-1.5 1.5 1.5 0 01-1.5 1.5zm4 0A1.5 1.5 0 1117.5 11a1.5 1.5 0 01-1.5 1.5z" />
    </svg>
  )
}

function NotificationsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 19h-8.28a2 2 0 11-3.44 0H2v-1a4.36 4.36 0 011.1-2.28A4.35 4.35 0 014 13.72V11a8 8 0 0116 0v2.72a4.35 4.35 0 01.9 1.96A4.36 4.36 0 0122 18z" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <rect x="9.5" y="2" width="5" height="5" rx="1" />
      <rect x="17" y="2" width="5" height="5" rx="1" />
      <rect x="2" y="9.5" width="5" height="5" rx="1" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <rect x="17" y="9.5" width="5" height="5" rx="1" />
      <rect x="2" y="17" width="5" height="5" rx="1" />
      <rect x="9.5" y="17" width="5" height="5" rx="1" />
      <rect x="17" y="17" width="5" height="5" rx="1" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 11L3 6h10z" />
    </svg>
  )
}
