'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Ticket, CalendarDays, Users, Smartphone, LogOut } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/tickets', label: 'Repair Tickets', icon: Ticket },
  { href: '/admin/appointments', label: 'Appointments', icon: CalendarDays },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/phones', label: 'Used Phones', icon: Smartphone },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-900 text-white fixed inset-y-0 left-0 hidden lg:flex flex-col z-30">
        <div className="p-5 border-b border-gray-800">
          <Link href="/">
            <Image src="/logo.jpg" alt="TechToys" width={110} height={44} className="h-11 w-auto object-contain bg-white rounded-lg p-1" />
          </Link>
          <div className="text-xs text-gray-500 mt-2 font-medium uppercase tracking-wider">Admin Panel</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${pathname === href ? 'bg-orange-500 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 w-full text-gray-400 hover:text-white text-sm font-medium transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="lg:ml-60 flex-1 p-6">
        {/* Mobile nav */}
        <div className="lg:hidden flex gap-2 overflow-x-auto mb-6 pb-2">
          {nav.map(({ href, label }) => (
            <Link key={href} href={href}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${pathname === href ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'}`}>
              {label}
            </Link>
          ))}
        </div>
        {children}
      </main>
    </div>
  )
}
