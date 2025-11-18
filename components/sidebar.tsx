'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LayoutGrid, CheckSquare, CheckCircle2, XCircle, Zap, User } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
}

const menuItems = [
  {
    icon: LayoutGrid,
    label: 'Dashboard Overview',
    href: '#',
  },
  {
    icon: CheckSquare,
    label: 'Accepted Jobs',
    href: '#',
  },
  {
    icon: CheckCircle2,
    label: 'Completed Jobs',
    href: '#',
  },
  {
    icon: XCircle,
    label: 'Canceled Jobs',
    href: '#',
  },
  {
    icon: Zap,
    label: 'Earning',
    href: '#',
  },
  {
    icon: User,
    label: 'Profile',
    href: '#',
  },
]

export function Sidebar({ isOpen }: SidebarProps) {
  const [activeItem, setActiveItem] = useState(0)

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-0'
      } bg-white border-r border-border transition-all duration-300 overflow-hidden lg:w-64 flex flex-col h-full`}
    >
      <div className="p-6 flex-1">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
            S
          </div>
          <div>
            <h1 className="font-bold text-lg">Deltabits LLC</h1>
            <p className="text-xs text-muted-foreground">Your one stop solution</p>
          </div>
        </div>

        <nav className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground px-3 py-2 uppercase tracking-wider">
            Main Menu
          </p>
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Link
                key={index}
                href={item.href}
                onClick={() => setActiveItem(index)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  activeItem === index
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* AI Assistance Section */}
      <div className="p-6 border-t border-border">
        <div className="text-xs text-muted-foreground mb-2">
          <p>Whole Desktop is Powering by ServiceLoan AI</p>
        </div>
        
        <div className="rounded-lg bg-primary p-4 text-white mb-4">
          <h3 className="font-bold text-sm mb-2">Need AI Assistance?</h3>
          <p className="text-xs mb-3 opacity-90">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
          <button className="w-full bg-white text-primary font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            Talk Now!
          </button>
        </div>

        {/* User Profile Section */}
        <div className="flex items-center gap-3 pt-4 border-t border-border/50">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-medium">Wade Warren</p>
            <p className="text-xs text-muted-foreground">example@yahoo.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}