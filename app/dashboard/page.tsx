'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { Appointment, RepairTicket } from '@/lib/types'
import { CalendarDays, Ticket, LogOut, Plus, ChevronRight, User } from 'lucide-react'

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
  received: 'bg-blue-100 text-blue-700 border-blue-200',
  diagnosing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  waiting_for_parts: 'bg-orange-100 text-orange-700 border-orange-200',
  in_repair: 'bg-purple-100 text-purple-700 border-purple-200',
  ready_for_pickup: 'bg-green-100 text-green-700 border-green-200',
  cannot_repair: 'bg-red-100 text-red-700 border-red-200',
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string; full_name?: string } | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [tickets, setTickets] = useState<RepairTicket[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.push('/login'); return }
      const email = session.user.email!
      setUser({ email, full_name: session.user.user_metadata?.full_name })
      const [a, t] = await Promise.all([
        supabase.from('appointments').select('*').eq('customer_email', email).order('created_at', { ascending: false }),
        supabase.from('repair_tickets').select('*').eq('customer_email', email).order('created_at', { ascending: false }),
      ])
      setAppointments(a.data || [])
      setTickets(t.data || [])
      setLoading(false)
    }
    load()
  }, [router])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-400">Loading...</div>

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-gray-900">{user?.full_name || 'My Dashboard'}</h1>
                <p className="text-gray-400 text-sm">{user?.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-gray-700 text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <Link href="/book" className="bg-orange-500 hover:bg-orange-600 text-white rounded-2xl p-5 flex items-center gap-4 transition-colors shadow-sm">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"><Plus className="w-5 h-5" /></div>
              <div>
                <div className="font-bold">Book Appointment</div>
                <div className="text-orange-100 text-sm">Schedule a new repair</div>
              </div>
              <ChevronRight className="w-5 h-5 ml-auto" />
            </Link>
            <Link href="/track" className="bg-white border border-gray-200 hover:border-cyan-300 hover:bg-cyan-50 text-gray-900 rounded-2xl p-5 flex items-center gap-4 transition-colors shadow-sm">
              <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center"><Ticket className="w-5 h-5 text-cyan-600" /></div>
              <div>
                <div className="font-bold">Track a Repair</div>
                <div className="text-gray-400 text-sm">Check status by ticket #</div>
              </div>
              <ChevronRight className="w-5 h-5 ml-auto text-gray-300" />
            </Link>
          </div>

          {/* Appointments */}
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-extrabold text-gray-900">My Appointments</h2>
              <span className="ml-auto text-sm text-gray-400">{appointments.length} total</span>
            </div>
            {appointments.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
                <CalendarDays className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400">No appointments yet.</p>
                <Link href="/book" className="text-orange-500 hover:text-orange-600 text-sm font-medium mt-1 inline-block">Book your first repair →</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map(a => (
                  <div key={a.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-sm transition-shadow">
                    <div>
                      <div className="font-bold text-gray-900">{a.device_brand} {a.device_model}</div>
                      <div className="text-gray-500 text-sm">{a.preferred_date} at {a.preferred_time}</div>
                      <div className="text-gray-400 text-sm mt-0.5">{a.issue_description}</div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border capitalize self-start sm:self-auto ${statusColors[a.status]}`}>
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Tickets */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Ticket className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-extrabold text-gray-900">My Repair Tickets</h2>
              <span className="ml-auto text-sm text-gray-400">{tickets.length} total</span>
            </div>
            {tickets.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
                <Ticket className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400">No repair tickets yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.map(t => (
                  <div key={t.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-sm transition-shadow">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-cyan-600 text-sm">{t.ticket_number}</span>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${statusColors[t.status]}`}>
                          {t.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <div className="font-bold text-gray-900">{t.device_brand} {t.device_model}</div>
                      <div className="text-gray-400 text-sm">{t.issue_description}</div>
                    </div>
                    <Link href={`/track?ticket=${t.ticket_number}`} className="text-orange-500 hover:text-orange-600 text-sm font-medium whitespace-nowrap flex items-center gap-1">
                      View details <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
