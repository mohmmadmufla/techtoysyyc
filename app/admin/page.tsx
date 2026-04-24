'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { supabase } from '@/lib/supabase'
import { Ticket, CalendarDays, Users, Wrench, Smartphone } from 'lucide-react'

const ADMIN_EMAIL = 'techtoys.contact@gmail.com'

export default function AdminPage() {
  const router = useRouter()
  const [stats, setStats] = useState({ tickets: 0, open: 0, appointments: 0, customers: 0, phones: 0 })
  const [recentTickets, setRecentTickets] = useState<{ticket_number: string; customer_name: string; status: string; device_brand: string; device_model: string}[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== ADMIN_EMAIL) { router.push('/login'); return }

      const [t, open, a, p, phones, recent] = await Promise.all([
        supabase.from('repair_tickets').select('id', { count: 'exact', head: true }),
        supabase.from('repair_tickets').select('id', { count: 'exact', head: true }).not('status', 'in', '("completed","cannot_repair")'),
        supabase.from('appointments').select('id', { count: 'exact', head: true }),
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('phones_for_sale').select('id', { count: 'exact', head: true }).eq('sold', false),
        supabase.from('repair_tickets').select('ticket_number,customer_name,status,device_brand,device_model').order('created_at', { ascending: false }).limit(5),
      ])

      setStats({ tickets: t.count || 0, open: open.count || 0, appointments: a.count || 0, customers: p.count || 0, phones: phones.count || 0 })
      setRecentTickets(recent.data || [])
      setLoading(false)
    }
    load()
  }, [router])

  const statusColors: Record<string, string> = {
    received: 'bg-blue-100 text-blue-700', diagnosing: 'bg-yellow-100 text-yellow-700',
    waiting_for_parts: 'bg-orange-100 text-orange-700', in_repair: 'bg-purple-100 text-purple-700',
    ready_for_pickup: 'bg-green-100 text-green-700', completed: 'bg-gray-100 text-gray-600',
    cannot_repair: 'bg-red-100 text-red-700',
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-400">Loading...</div>

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {[
            { label: 'Total Tickets', value: stats.tickets, icon: Ticket, color: 'bg-blue-50 text-blue-600' },
            { label: 'Open Tickets', value: stats.open, icon: Wrench, color: 'bg-orange-50 text-orange-600' },
            { label: 'Appointments', value: stats.appointments, icon: CalendarDays, color: 'bg-purple-50 text-purple-600' },
            { label: 'Customers', value: stats.customers, icon: Users, color: 'bg-green-50 text-green-600' },
            { label: 'Phones for Sale', value: stats.phones, icon: Smartphone, color: 'bg-cyan-50 text-cyan-600' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-gray-900">{value}</div>
              <div className="text-xs text-gray-500 font-medium mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-extrabold text-gray-900 mb-4 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-orange-500" /> Recent Tickets
          </h2>
          {recentTickets.length === 0 ? (
            <p className="text-gray-400 text-sm">No tickets yet.</p>
          ) : (
            <div className="space-y-3">
              {recentTickets.map(t => (
                <div key={t.ticket_number} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <span className="font-mono text-cyan-600 font-bold text-sm">{t.ticket_number}</span>
                    <span className="text-gray-700 text-sm ml-3">{t.customer_name} – {t.device_brand} {t.device_model}</span>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[t.status]}`}>
                    {t.status.replace(/_/g, ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
