'use client'

import { Menu, Search, Bell, Cloud } from 'lucide-react'

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-40">
    <div className="flex items-center gap-4">
  {/* Weather Icon */}
  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
    <Cloud className="w-6 h-6 text-foreground" />
  </div>

  {/* Greeting Text */}
  <div>
    <h2 className="text-lg font-semibold text-foreground flex items-center gap-1">
      Good Morning, Sunny 36°C
    </h2>
    <p className="text-sm text-muted-foreground flex items-center gap-1">
      Welcome Back To Deltabits LLC <span>👋</span>
    </p>
  </div>
</div>


      <div className="flex items-center gap-4">

  {/* Search Box */}
  <div className="hidden md:flex items-center gap-2 bg-white border rounded-full px-4 py-2 shadow-sm">
    <Search className="w-4 h-4 text-muted-foreground" />
    <input
      type="text"
      placeholder="Search.."
      className="bg-transparent outline-none text-sm w-48"
    />
  </div>

  {/* Notification Button */}
  <button className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full hover:bg-muted/70 transition">
    <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
      <Bell className="w-4 h-4 text-white" />
    </div>
    <p className="text-sm font-medium text-foreground">Notification</p>
  </button>

</div>

    </header>
  )
}
