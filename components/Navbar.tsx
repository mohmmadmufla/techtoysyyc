'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

const services = [
  { href: '/services/screen-replacement', label: 'Screen Replacement' },
  { href: '/services/battery-replacement', label: 'Battery Replacement' },
  { href: '/services/data-recovery', label: 'Data Recovery' },
  { href: '/services/charging-port', label: 'Charging Port Repair' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/logo.jpg" alt="TechToys" width={130} height={52} className="h-12 w-auto object-contain" priority />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Link href="/" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/') ? 'text-orange-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}>
              Home
            </Link>

            {/* Services dropdown */}
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-52 bg-white border border-gray-200 rounded-xl shadow-lg py-2 mt-1">
                  {services.map(s => (
                    <Link key={s.href} href={s.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors">
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/buy" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/buy') ? 'text-orange-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}>
              Used Phones
            </Link>
            <Link href="/track" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/track') ? 'text-orange-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}>
              Track Repair
            </Link>
            <Link href="/#contact" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Login
            </Link>
            <Link href="/book" className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm">
              Book Repair
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-gray-600 hover:text-gray-900">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-1">
          <Link href="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">Home</Link>
          <div className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-2">Services</div>
          {services.map(s => (
            <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-500">
              {s.label}
            </Link>
          ))}
          <Link href="/buy" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">Used Phones</Link>
          <Link href="/track" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">Track Repair</Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">Contact</Link>
          <div className="pt-3 flex flex-col gap-2">
            <Link href="/login" onClick={() => setOpen(false)} className="block px-3 py-2 text-center text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50">Login</Link>
            <Link href="/book" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-center text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-full">Book Repair</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
