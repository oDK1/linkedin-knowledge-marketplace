'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E0DDD8] flex items-center justify-around h-14 px-2">
      <Link
        href="/"
        className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 ${pathname === '/' ? 'text-black' : 'text-[#666]'}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7z" />
        </svg>
        <span className="text-[10px] font-medium">Home</span>
        {pathname === '/' && <span className="absolute bottom-0 w-10 h-[2px] bg-black rounded-t" />}
      </Link>

      <Link
        href="/"
        className="flex flex-col items-center justify-center flex-1 h-full gap-0.5 text-[#0A66C2]"
        onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault()
            document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' })
          }
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.5 2H8.5L2 9h20zM2 11l10 11L22 11z" />
        </svg>
        <span className="text-[10px] font-semibold">Marketplace</span>
      </Link>

      <Link
        href="/dashboard"
        className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 ${pathname === '/dashboard' ? 'text-black' : 'text-[#666]'}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
        </svg>
        <span className="text-[10px] font-medium">Dashboard</span>
        {pathname === '/dashboard' && <span className="absolute bottom-0 w-10 h-[2px] bg-black rounded-t" />}
      </Link>

      <Link
        href="/dashboard"
        className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 relative ${pathname === '/dashboard' ? 'text-black' : 'text-[#666]'}`}
      >
        <div className="relative">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 19h-8.28a2 2 0 11-3.44 0H2v-1a4.36 4.36 0 011.1-2.28A4.35 4.35 0 014 13.72V11a8 8 0 0116 0v2.72a4.35 4.35 0 01.9 1.96A4.36 4.36 0 0122 18z" />
          </svg>
          <span className="absolute -top-1 -right-1 bg-[#CC1016] text-white text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">2</span>
        </div>
        <span className="text-[10px] font-medium">Alerts</span>
      </Link>
    </nav>
  )
}
