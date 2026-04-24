'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { supabase } from '@/lib/supabase'
import { RepairTicket, RepairStatus, DeviceType } from '@/lib/types'
import { Plus, X, Send } from 'lucide-react'

const ADMIN_EMAIL = 'techtoys.contact@gmail.com'
const statuses: RepairStatus[] = ['received','diagnosing','waiting_for_parts','in_repair','ready_for_pickup','completed','cannot_repair']
const deviceTypes: DeviceType[] = ['phone','laptop','ipad','computer','other']

const statusColors: Record<string, string> = {
  received: 'bg-blue-100 text-blue-700 border-blue-200',
  diagnosing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  waiting_for_parts: 'bg-orange-100 text-orange-700 border-orange-200',
  in_repair: 'bg-purple-100 text-purple-700 border-purple-200',
  ready_for_pickup: 'bg-green-100 text-green-700 border-green-200',
  completed: 'bg-gray-100 text-gray-600 border-gray-200',
  cannot_repair: 'bg-red-100 text-red-700 border-red-200',
}

const inputClass = "w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"

function genTicket() { return `TKT-${Math.floor(Math.random() * 90000) + 10000}` }

const emptyForm = { customer_name:'', customer_email:'', customer_phone:'', device_type:'phone' as DeviceType, device_brand:'', device_model:'', issue_description:'', status:'received' as RepairStatus, estimated_cost:'', final_cost:'', technician_notes:'' }

export default function AdminTicketsPage() {
  const router = useRouter()
  const [tickets, setTickets] = useState<RepairTicket[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editTicket, setEditTicket] = useState<RepairTicket | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [sendingEmail, setSendingEmail] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== ADMIN_EMAIL) { router.push('/login'); return }
      await fetchTickets()
    }
    load()
  }, [router])

  async function fetchTickets() {
    const { data } = await supabase.from('repair_tickets').select('*').order('created_at', { ascending: false })
    setTickets(data || [])
    setLoading(false)
  }

  function openNew() { setForm(emptyForm); setEditTicket(null); setShowForm(true) }

  function openEdit(t: RepairTicket) {
    setForm({ customer_name: t.customer_name, customer_email: t.customer_email, customer_phone: t.customer_phone, device_type: t.device_type, device_brand: t.device_brand, device_model: t.device_model, issue_description: t.issue_description, status: t.status, estimated_cost: t.estimated_cost?.toString() || '', final_cost: t.final_cost?.toString() || '', technician_notes: t.technician_notes || '' })
    setEditTicket(t)
    setShowForm(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const payload = { ...form, estimated_cost: form.estimated_cost ? parseFloat(form.estimated_cost) : null, final_cost: form.final_cost ? parseFloat(form.final_cost) : null, technician_notes: form.technician_notes || null, updated_at: new Date().toISOString() }

    if (editTicket) {
      // If status changed, send email notification
      if (editTicket.status !== form.status) {
        await fetch('/api/ticket-update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticketId: editTicket.id, ...payload }) })
      } else {
        await supabase.from('repair_tickets').update(payload).eq('id', editTicket.id)
      }
    } else {
      await supabase.from('repair_tickets').insert({ ...payload, ticket_number: genTicket() })
    }
    await fetchTickets()
    setShowForm(false)
    setSaving(false)
  }

  async function sendUpdate(ticket: RepairTicket) {
    setSendingEmail(ticket.id)
    await fetch('/api/ticket-update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticketId: ticket.id, status: ticket.status, technician_notes: ticket.technician_notes, estimated_cost: ticket.estimated_cost, final_cost: ticket.final_cost }) })
    setSendingEmail(null)
    alert(`Update sent to ${ticket.customer_email}`)
  }

  const filtered = tickets.filter(t => {
    const matchStatus = filterStatus === 'all' || t.status === filterStatus
    const matchSearch = !search || t.customer_name.toLowerCase().includes(search.toLowerCase()) || t.ticket_number.includes(search.toUpperCase())
    return matchStatus && matchSearch
  })

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>

  return (
    <AdminLayout>
      <div className="max-w-6xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900">Repair Tickets</h1>
          <button onClick={openNew} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> New Ticket
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or ticket #..."
            className="bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 w-56" />
          {['all', ...statuses].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`text-xs px-3 py-2 rounded-xl border font-medium capitalize transition-colors ${filterStatus === s ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-orange-300'}`}>
              {s.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-400">No tickets found.</div>}
          {filtered.map(t => (
            <div key={t.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-sm transition-shadow">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono font-bold text-cyan-600">{t.ticket_number}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${statusColors[t.status]}`}>{t.status.replace(/_/g, ' ')}</span>
                </div>
                <div className="font-bold text-gray-900">{t.customer_name} — {t.device_brand} {t.device_model}</div>
                <div className="text-gray-500 text-sm truncate">{t.issue_description}</div>
                <div className="text-xs text-gray-400 mt-1">{t.customer_phone} · {t.customer_email}</div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => sendUpdate(t)} disabled={sendingEmail === t.id}
                  className="flex items-center gap-1.5 text-xs bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 px-3 py-2 rounded-xl font-medium transition-colors disabled:opacity-50">
                  <Send className="w-3.5 h-3.5" /> {sendingEmail === t.id ? 'Sending...' : 'Email Update'}
                </button>
                <button onClick={() => openEdit(t)} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium transition-colors">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-extrabold text-gray-900">{editTicket ? `Edit ${editTicket.ticket_number}` : 'New Repair Ticket'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Customer Name *</label><input type="text" required value={form.customer_name} onChange={e => setForm(p => ({...p, customer_name: e.target.value}))} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Phone *</label><input type="tel" required value={form.customer_phone} onChange={e => setForm(p => ({...p, customer_phone: e.target.value}))} className={inputClass} /></div>
              <div className="sm:col-span-2"><label className="block text-xs font-semibold text-gray-600 mb-1">Email (for updates)</label><input type="email" value={form.customer_email} onChange={e => setForm(p => ({...p, customer_email: e.target.value}))} className={inputClass} /></div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Device Type *</label>
                <select required value={form.device_type} onChange={e => setForm(p => ({...p, device_type: e.target.value as DeviceType}))} className={inputClass}>
                  {deviceTypes.map(d => <option key={d} value={d} className="capitalize">{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Status *</label>
                <select required value={form.status} onChange={e => setForm(p => ({...p, status: e.target.value as RepairStatus}))} className={inputClass}>
                  {statuses.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Brand *</label><input type="text" required value={form.device_brand} onChange={e => setForm(p => ({...p, device_brand: e.target.value}))} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Model *</label><input type="text" required value={form.device_model} onChange={e => setForm(p => ({...p, device_model: e.target.value}))} className={inputClass} /></div>
              <div className="sm:col-span-2"><label className="block text-xs font-semibold text-gray-600 mb-1">Issue Description *</label><textarea required rows={2} value={form.issue_description} onChange={e => setForm(p => ({...p, issue_description: e.target.value}))} className={`${inputClass} resize-none`} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Estimated Cost ($)</label><input type="number" step="0.01" value={form.estimated_cost} onChange={e => setForm(p => ({...p, estimated_cost: e.target.value}))} className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Final Cost ($)</label><input type="number" step="0.01" value={form.final_cost} onChange={e => setForm(p => ({...p, final_cost: e.target.value}))} className={inputClass} /></div>
              <div className="sm:col-span-2"><label className="block text-xs font-semibold text-gray-600 mb-1">Technician Notes</label><textarea rows={2} value={form.technician_notes} onChange={e => setForm(p => ({...p, technician_notes: e.target.value}))} className={`${inputClass} resize-none`} /></div>
              <div className="sm:col-span-2 flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors">
                  {saving ? 'Saving...' : editTicket ? 'Update Ticket' : 'Create Ticket'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
