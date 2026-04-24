import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="bg-white inline-block rounded-xl p-2 mb-4">
              <Image src="/logo.jpg" alt="TechToys" width={110} height={44} className="h-11 w-auto object-contain" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Calgary&apos;s trusted tech repair shop. Fast, reliable, affordable repairs for all your devices.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ['Screen Replacement', '/services/screen-replacement'],
                ['Battery Replacement', '/services/battery-replacement'],
                ['Data Recovery', '/services/data-recovery'],
                ['Charging Port Repair', '/services/charging-port'],
                ['Used Phones for Sale', '/buy'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-orange-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ['Book Appointment', '/book'],
                ['Track My Repair', '/track'],
                ['Customer Login', '/login'],
                ['Create Account', '/signup'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-orange-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>26 Ave SE, Calgary, AB T2B 2K4</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <a href="tel:7808046786" className="block hover:text-orange-400 transition-colors">780-804-6786</a>
                  <a href="tel:3688879342" className="block hover:text-orange-400 transition-colors">368-887-9342</a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href="mailto:techtoys.contact@gmail.com" className="hover:text-orange-400 transition-colors">techtoys.contact@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <div>
                  <div>Mon–Fri: 10:00 AM – 7:00 PM</div>
                  <div>Saturday: 11:00 AM – 5:00 PM</div>
                  <div className="text-red-400">Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} TechToys Mobile Repairs & Accessories. All rights reserved.</span>
          <span>Calgary, Alberta, Canada</span>
        </div>
      </div>
    </footer>
  )
}
