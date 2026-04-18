'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  AlertTriangle,
  Heart,
  Scale,
  Users,
  Settings,
  BarChart3,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigationItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview & status',
  },
  {
    label: 'Emergency Alert',
    href: '/emergency',
    icon: AlertTriangle,
    description: 'Quick SOS & alerts',
  },
  {
    label: 'Threat Detection',
    href: '/threats',
    icon: Heart,
    description: 'Risk analysis & warnings',
  },
  {
    label: 'Legal Guidance',
    href: '/legal',
    icon: Scale,
    description: 'Rights & resources',
  },
  {
    label: 'Community',
    href: '/community',
    icon: Users,
    description: 'Connect & support',
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    description: 'Statistics & reports',
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'Preferences & account',
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn(
        'fixed left-0 top-0 z-30 h-screen w-64 border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out lg:relative',
        !isOpen && '-translate-x-full lg:translate-x-0'
      )}>
        <div className="flex h-full flex-col">
          {/* Close button for mobile */}
          <div className="flex items-center justify-between border-b border-sidebar-border px-6 py-4 lg:hidden">
            <span className="text-sm font-semibold">Navigation</span>
            <button
              onClick={onClose}
              className="rounded-lg p-1 hover:bg-sidebar-accent/20"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onClose()}
                  className={cn(
                    'group flex flex-col gap-1 rounded-lg px-4 py-3 transition-colors',
                    isActive
                      ? 'bg-sidebar-primary/20 text-sidebar-primary'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn(
                      'h-5 w-5 transition-colors',
                      isActive && 'text-sidebar-primary'
                    )} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <span className="pl-8 text-xs text-sidebar-foreground/60">
                    {item.description}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-sidebar-border px-6 py-4 text-xs text-sidebar-foreground/60">
            <p>SafeGuard v1.0</p>
            <p className="mt-1">Your safety, our priority</p>
          </div>
        </div>
      </aside>
    </>
  )
}
