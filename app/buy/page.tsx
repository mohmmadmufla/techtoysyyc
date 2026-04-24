'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { PhoneForSale } from '@/lib/types'
import { Smartphone, Phone } from 'lucide-react'

const conditionColors = {
  excellent: 'bg-green-100 text-green-700 border-green-200',
  good: 'bg-blue-100 text-blue-700 border-blue-200',
  fair: 'bg-yellow-100 text-yellow-700 border-yellow-200',
}

export default function BuyPage() {
  const [phones, setPhones] = useState<PhoneForSale[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('phones_for_sale').select('*').eq('sold', false).order('created_at', { ascending: false })
      .then(({ data }) => { setPhones(data || []); setLoading(false) })
  }, [])

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-white py-14 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-7 h-7 text-cyan-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Used Phones For Sale</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Quality pre-owned phones — all tested, cleaned, and ready to use. Great prices, no contracts.</p>
          </div>
        </section>

        <section className="py-14 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="text-center text-gray-400 py-20">Loading available phones...</div>
            ) : phones.length === 0 ? (
              <div className="text-center py-20">
                <Smartphone className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-gray-500 font-semibold text-lg">No phones available right now</h3>
                <p className="text-gray-400 text-sm mt-1 mb-6">Check back soon or contact us — we get new inventory regularly.</p>
                <a href="tel:7808046786" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                  <Phone className="w-4 h-4" /> Call for Availability
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {phones.map(phone => (
                  <div key={phone.id} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-300 transition-all">
                    <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                      <Smartphone className="w-7 h-7 text-gray-400" />
                    </div>
                    <div className="mb-3">
                      <h3 className="font-bold text-gray-900 text-lg">{phone.brand} {phone.model}</h3>
                      <div className="text-gray-500 text-sm">{phone.storage} · {phone.color}</div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${conditionColors[phone.condition]}`}>
                      {phone.condition} Condition
                    </span>
                    {phone.description && (
                      <p className="text-gray-500 text-sm mt-3 line-clamp-2">{phone.description}</p>
                    )}
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-orange-500">${phone.price}</span>
                      <a href="tel:7808046786" className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
                        Inquire
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 bg-cyan-50 border border-cyan-200 rounded-2xl p-8 text-center">
              <h3 className="font-bold text-gray-900 text-xl mb-2">Looking for a specific phone?</h3>
              <p className="text-gray-500 mb-4">Call us and we&apos;ll let you know what we have in stock or when we expect new inventory.</p>
              <a href="tel:7808046786" className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                <Phone className="w-4 h-4" /> 780-804-6786
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
