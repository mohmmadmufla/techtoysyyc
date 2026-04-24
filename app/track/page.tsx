'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { RepairTicket, RepairStatus } from '@/lib/types'
import { Search, Package, Clock, Wrench, Truck, CheckCircle, XCircle, Phone } from 'lucide-react'

const statusConfig: Record<RepairStatus, { label: string; color: string; bg: string; icon: React.ElementType; step: number }> = {
  received:          { label: 'Device Received',       color: 'text-blue-600',   bg: 'bg-blue-50 border-blue-200',   icon: Package,      step: 1 },
  diagnosing:        { label: 'Diagnosing Issue',       color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200', icon: Search,      step: 2 },
  waiting_for_parts: { label: 'Waiting for Parts',      color: 'text-orange-600', bg: 'bg-orange-50 border-orange-200', icon: Clock,       step: 3 },
  in_repair:         { label: 'In Repair',               color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200', icon: Wrench,      step: 4 },
  ready_for_pickup:  { label: '✅ Ready for Pickup!',   color: 'text-green-600',  bg: 'bg-green-50 border-green-200',  icon: Truck,       step: 5 },
  completed:         { label: 'Repair Completed',        color: 'text-green-700',  bg: 'bg-green-50 border-green-200',  icon: CheckCircle, step: 6 },
  cannot_repair:     { label: 'Cannot Repair',           color: 'text-red-600',    bg: 'bg-red-50 border-red-200',      icon: XCircle,     step: 0 },
}

const steps = ['Received', 'Diagnosing', 'Waiting for Parts', 'In Repair', 'Ready for Pickup', 'Completed']

export default function TrackPage() {
  const [ticketNumber, setTicketNumber] = useState('')
  const [ticket, setTicket] = useState<RepairTicket | null>(null)
  const [loading, setLoading] = useState(false)
  const [notFound, setNotFound] = useState(false)

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setNotFound(false)
    setTicket(null)

    const { data } = await supabase
      .from('repair_tickets')
      .select('*')
      .eq('ticket_number', ticketNumber.trim().toUpperCase())
      .single()

    if (data) setTicket(data)
    else setNotFound(true)
    setLoading(false)
  }

  const status = ticket ? statusConfig[ticket.status] : null
  const StatusIcon = status?.icon

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-20 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-cyan-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900">Track Your Repair</h1>
            <p className="text-gray-500 mt-2">Enter the ticket number from your receipt to check your repair status.</p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-3 mb-8">
            <input type="text" value={ticketNumber} onChange={e => setTicketNumber(e.target.value)}
              placeholder="e.g. TKT-12345" required
              className="flex-1 bg-white border border-gray-300 text-gray-900 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 uppercase placeholder:normal-case placeholder:text-gray-400" />
            <button type="submit" disabled={loading}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold px-6 py-3.5 rounded-xl transition-colors shadow-sm">
              {loading ? '...' : 'Track'}
            </button>
          </form>

          {notFound && (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
              <XCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 text-lg">Ticket not found</h3>
              <p className="text-gray-500 text-sm mt-1 mb-4">Please double-check the ticket number. It looks like <strong>TKT-12345</strong></p>
              <a href="tel:7808046786" className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-600">
                <Phone className="w-4 h-4" /> Call us: 780-804-6786
              </a>
            </div>
          )}

          {ticket && status && StatusIcon && (
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              {/* Status banner */}
              <div className={`px-6 py-5 border-b ${status.bg} border`}>
                <div className="flex items-center gap-3">
                  <StatusIcon className={`w-6 h-6 ${status.color}`} />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Status</div>
                    <div className={`text-xl font-extrabold ${status.color}`}>{status.label}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs text-gray-400">Ticket #</div>
                    <div className="font-mono font-bold text-gray-900">{ticket.ticket_number}</div>
                  </div>
                </div>
              </div>

              {/* Progress */}
              {ticket.status !== 'cannot_repair' && (
                <div className="px-6 py-5 border-b border-gray-100">
                  <div className="flex items-center gap-1 mb-2">
                    {steps.map((_, i) => (
                      <div key={i} className={`h-2 flex-1 rounded-full transition-all ${i < status.step ? 'bg-orange-500' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Received</span>
                    <span>Completed</span>
                  </div>
                </div>
              )}

              {/* Details */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Customer</div>
                    <div className="font-semibold text-gray-900">{ticket.customer_name}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Device</div>
                    <div className="font-semibold text-gray-900 capitalize">{ticket.device_brand} {ticket.device_model}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Dropped Off</div>
                    <div className="font-semibold text-gray-900">{new Date(ticket.created_at).toLocaleDateString('en-CA')}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Last Updated</div>
                    <div className="font-semibold text-gray-900">{new Date(ticket.updated_at).toLocaleDateString('en-CA')}</div>
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Issue Reported</div>
                  <div className="bg-gray-50 rounded-xl px-4 py-3 text-gray-700 text-sm border border-gray-100">{ticket.issue_description}</div>
                </div>

                {ticket.technician_notes && (
                  <div>
                    <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Technician Notes</div>
                    <div className="bg-orange-50 rounded-xl px-4 py-3 text-gray-700 text-sm border border-orange-100">{ticket.technician_notes}</div>
                  </div>
                )}

                {ticket.estimated_cost && !ticket.final_cost && (
                  <div className="flex justify-between items-center bg-gray-50 rounded-xl px-5 py-3.5 border border-gray-200">
                    <span className="text-gray-500 font-medium">Estimated Cost</span>
                    <span className="font-bold text-gray-900 text-lg">${Number(ticket.estimated_cost).toFixed(2)}</span>
                  </div>
                )}

                {ticket.final_cost && (
                  <div className="flex justify-between items-center bg-orange-50 rounded-xl px-5 py-3.5 border border-orange-200">
                    <span className="text-orange-700 font-semibold">Total Amount</span>
                    <span className="font-extrabold text-orange-600 text-2xl">${Number(ticket.final_cost).toFixed(2)}</span>
                  </div>
                )}

                <div className="pt-2 text-center text-xs text-gray-400">
                  Questions? Call us at <a href="tel:7808046786" className="text-orange-500 font-medium">780-804-6786</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
