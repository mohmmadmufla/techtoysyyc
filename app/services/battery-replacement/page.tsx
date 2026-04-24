import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Zap, CheckCircle, ChevronRight, Clock, Shield } from 'lucide-react'

export default function BatteryReplacementPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-white py-16 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-orange-500">Home</Link> /
              <span>Battery Replacement</span>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center shrink-0">
                <Zap className="w-8 h-8 text-yellow-500" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Battery Replacement</h1>
                <p className="text-gray-500 text-lg">Is your device dying too fast? We replace batteries for all major brands quickly and affordably.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">Signs You Need a New Battery</h2>
                <ul className="space-y-3">
                  {['Battery drains in a few hours','Phone shuts off before reaching 0%','Battery swollen or expanded','Device only works when plugged in','Battery health below 80%','Overheating while charging'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">Devices We Repair</h2>
                <ul className="space-y-3">
                  {['iPhone (all models)','Samsung Galaxy','Google Pixel','iPad & Tablets','MacBook laptops','Windows laptops – All Brands'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
              {[
                { icon: Clock, title: '30–60 Minutes', desc: 'Battery replacements are fast — done while you wait' },
                { icon: Shield, title: '90-Day Warranty', desc: 'Full warranty on the replacement battery' },
                { icon: Zap, title: 'OEM Quality', desc: 'High-capacity batteries for full performance' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-orange-50 border border-orange-100 rounded-xl p-5 text-center">
                  <Icon className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <div className="font-bold text-gray-900">{title}</div>
                  <div className="text-gray-500 text-sm mt-1">{desc}</div>
                </div>
              ))}
            </div>
            <div className="bg-orange-500 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-extrabold text-white mb-2">Get your battery replaced today</h2>
              <p className="text-orange-100 mb-6">Walk in or book online. Free diagnostic included.</p>
              <Link href="/book" className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-3 rounded-full inline-flex items-center gap-2 transition-colors">
                Book Repair <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
