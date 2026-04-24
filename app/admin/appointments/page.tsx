'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { supabase } from '@/lib/supabase'
import { Appointment, AppointmentStatus } from '@/lib/types'
import { Phone, Mail } from 'lucide-react'

const ADMIN_EMAIL = 'techtoys.contact@gmail.com'
const statuses: AppointmentStatus[] = ['pending', 'confirmed', 'cancelled', 'completed']

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
}

export default function AdminAppointmentsPage() {
  const router = useRouter()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== ADMIN_EMAIL) { router.push('/login'); return }
      const { data } = await supabase.from('appointments').select('*').order('preferred_date', { ascending: true })
      setAppointments(data || [])
      setLoading(false)
    }
    load()
  }, [router])

  async function updateStatus(id: string, status: AppointmentStatus) {
    setUpdating(id)
    await supabase.from('appointments').update({ status }).eq('id', id)
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a))
    setUpdating(null)
  }

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter)

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Appointments</h1>

        <div className="flex gap-2 mb-5 flex-wrap">
          {['all', ...statuses].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`text-xs px-3 py-2 rounded-xl border font-medium capitalize transition-colors ${filter === s ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-orange-300'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-400">No appointments found.</div>}
          {filtered.map(a => (
            <div key={a.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-sm transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${statusColors[a.status]}`}>{a.status}</span>
                    <span className="text-gray-500 text-sm font-medium">{a.preferred_date} at {a.preferred_time}</span>
                  </div>
                  <div className="font-bold text-gray-900 text-lg">{a.customer_name}</div>
                  <div className="text-gray-600 text-sm">{a.device_brand} {a.device_model} <span className="text-gray-400 capitalize">({a.device_type})</span></div>
                  <div className="text-gray-500 text-sm mt-1">{a.issue_description}</div>
                  <div className="flex items-center gap-4 mt-2">
                    <a href={`tel:${a.customer_phone}`} className="flex items-center gap-1.5 text-xs text-cyan-600 hover:text-cyan-700 font-medium">
                      <Phone className="w-3.5 h-3.5" /> {a.customer_phone}
                    </a>
                    <a href={`mailto:${a.customer_email}`} className="flex items-center gap-1.5 text-xs text-cyan-600 hover:text-cyan-700 font-medium">
                      <Mail className="w-3.5 h-3.5" /> {a.customer_email}
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {statuses.filter(s => s !== a.status).map(s => (
                    <button key={s} onClick={() => updateStatus(a.id, s)} disabled={updating === a.id}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl capitalize font-medium transition-colors disabled:opacity-50">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
