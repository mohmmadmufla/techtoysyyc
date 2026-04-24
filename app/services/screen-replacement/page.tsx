import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Smartphone, CheckCircle, ChevronRight, Clock, Shield } from 'lucide-react'

export default function ScreenReplacementPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-white py-16 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-orange-500">Home</Link> /
              <span>Screen Replacement</span>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                <Smartphone className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Screen Replacement</h1>
                <p className="text-gray-500 text-lg">Professional screen repairs for phones, tablets, and laptops. Most repairs done same day.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">What We Fix</h2>
                <ul className="space-y-3">
                  {['Cracked or shattered screen glass','Broken LCD or OLED display','Touchscreen not responding','Dead pixels or lines on screen','Water damaged display','Dim or flickering screen'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-gray-900 text-xl mb-4">Devices We Repair</h2>
                <ul className="space-y-3">
                  {['iPhone (all models)','Samsung Galaxy (all models)','Google Pixel','iPad & Tablets','MacBook & Laptops','Android Phones – All Brands'].map(item => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
              {[
                { icon: Clock, title: 'Same Day', desc: 'Most screen repairs done in 1–2 hours' },
                { icon: Shield, title: '90-Day Warranty', desc: 'Parts and labour warranty on all repairs' },
                { icon: CheckCircle, title: 'Quality Parts', desc: 'OEM and premium aftermarket screens' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-orange-50 border border-orange-100 rounded-xl p-5 text-center">
                  <Icon className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <div className="font-bold text-gray-900">{title}</div>
                  <div className="text-gray-500 text-sm mt-1">{desc}</div>
                </div>
              ))}
            </div>

            <div className="bg-orange-500 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-extrabold text-white mb-2">Ready to fix your screen?</h2>
              <p className="text-orange-100 mb-6">Book online or walk in — we&apos;ll give you a free quote first.</p>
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
