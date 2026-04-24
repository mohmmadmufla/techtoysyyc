'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CalendarDays, CheckCircle, ChevronRight } from 'lucide-react'

const deviceTypes = ['phone', 'laptop', 'ipad', 'computer', 'other']
const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM']

const inputClass = "w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent placeholder:text-gray-400 transition"
const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5"

export default function BookPage() {
  const [form, setForm] = useState({
    customer_name: '', customer_email: '', customer_phone: '',
    device_type: 'phone', device_brand: '', device_model: '',
    issue_description: '', preferred_date: '', preferred_time: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const today = new Date().toISOString().split('T')[0]

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const day = new Date(form.preferred_date).getDay()
    if (day === 0) { setError('We are closed on Sundays. Please choose another day.'); return }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setSuccess(true)
    } catch {
      setError('Something went wrong. Please try again or call us at 780-804-6786.')
    }
    setLoading(false)
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-20 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-12">
          {success ? (
            <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Booking Received!</h2>
              <p className="text-gray-500 mb-1">Thank you, <strong className="text-gray-900">{form.customer_name}</strong>!</p>
              <p className="text-gray-500 mb-6">We&apos;ve sent a confirmation to <strong>{form.customer_email}</strong>. We&apos;ll confirm your appointment shortly.</p>
              <div className="bg-gray-50 rounded-xl p-5 text-left text-sm text-gray-600 space-y-2 mb-8 border border-gray-200">
                <div><span className="text-gray-400">Device:</span> <strong className="text-gray-900">{form.device_brand} {form.device_model}</strong></div>
                <div><span className="text-gray-400">Date:</span> <strong className="text-gray-900">{form.preferred_date} at {form.preferred_time}</strong></div>
                <div><span className="text-gray-400">Issue:</span> <strong className="text-gray-900">{form.issue_description}</strong></div>
              </div>
              <Link href="/" className="text-orange-500 hover:text-orange-600 font-medium flex items-center justify-center gap-1">
                ← Back to home
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CalendarDays className="w-7 h-7 text-orange-500" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900">Book a Repair</h1>
                <p className="text-gray-500 mt-2">Fill in the details below and we&apos;ll confirm your appointment.</p>
              </div>

              <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-7">
                  {/* Customer info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Your Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Full Name *</label>
                        <input type="text" name="customer_name" required value={form.customer_name} onChange={handleChange} placeholder="John Smith" className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Email *</label>
                        <input type="email" name="customer_email" required value={form.customer_email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Phone *</label>
                        <input type="tel" name="customer_phone" required value={form.customer_phone} onChange={handleChange} placeholder="403-xxx-xxxx" className={inputClass} />
                      </div>
                    </div>
                  </div>

                  {/* Device info */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Device Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Device Type *</label>
                        <select name="device_type" required value={form.device_type} onChange={handleChange} className={inputClass}>
                          {deviceTypes.map(t => <option key={t} value={t} className="capitalize">{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Brand *</label>
                        <input type="text" name="device_brand" required value={form.device_brand} onChange={handleChange} placeholder="e.g. Apple, Samsung" className={inputClass} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Model *</label>
                        <input type="text" name="device_model" required value={form.device_model} onChange={handleChange} placeholder="e.g. iPhone 15 Pro, Galaxy S24" className={inputClass} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Describe the Issue *</label>
                        <textarea name="issue_description" required rows={3} value={form.issue_description} onChange={handleChange}
                          placeholder="e.g. Cracked screen, won't charge, battery drains fast..." className={`${inputClass} resize-none`} />
                      </div>
                    </div>
                  </div>

                  {/* Appointment */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">Preferred Appointment</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Date *</label>
                        <input type="date" name="preferred_date" required value={form.preferred_date} onChange={handleChange} min={today} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Time *</label>
                        <select name="preferred_time" required value={form.preferred_time} onChange={handleChange} className={inputClass}>
                          <option value="">Select a time</option>
                          {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

                  <button type="submit" disabled={loading}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-4 rounded-full transition-colors shadow-md text-base flex items-center justify-center gap-2">
                    {loading ? 'Submitting...' : <><span>Confirm Booking</span><ChevronRight className="w-5 h-5" /></>}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    We&apos;ll send a confirmation email. Questions? Call <a href="tel:7808046786" className="text-orange-500 font-medium">780-804-6786</a>
                  </p>
                </form>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
