'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { supabase } from '@/lib/supabase'
import { Profile } from '@/lib/types'
import { Mail, Phone, Search } from 'lucide-react'

const ADMIN_EMAIL = 'techtoys.contact@gmail.com'

export default function AdminCustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== ADMIN_EMAIL) { router.push('/login'); return }
      const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
      setCustomers(data || [])
      setLoading(false)
    }
    load()
  }, [router])

  const filtered = customers.filter(c =>
    !search || c.full_name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()) || c.phone?.includes(search)
  )

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Customers</h1>
        <div className="relative mb-5 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..."
            className="w-full bg-white border border-gray-300 text-gray-900 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 gap-4 px-5 py-3 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span>Name</span><span>Contact</span><span>Joined</span>
          </div>
          {filtered.length === 0 && <div className="text-center text-gray-400 py-12">No customers found.</div>}
          {filtered.map(c => (
            <div key={c.id} className="grid grid-cols-3 gap-4 px-5 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
              <div className="font-semibold text-gray-900 truncate">{c.full_name}</div>
              <div className="space-y-1">
                <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-xs text-cyan-600 hover:text-cyan-700 truncate">
                  <Mail className="w-3 h-3 shrink-0" /> {c.email}
                </a>
                {c.phone && <a href={`tel:${c.phone}`} className="flex items-center gap-1.5 text-xs text-cyan-600 hover:text-cyan-700">
                  <Phone className="w-3 h-3 shrink-0" /> {c.phone}
                </a>}
              </div>
              <div className="text-gray-400 text-sm">{new Date(c.created_at).toLocaleDateString('en-CA')}</div>
            </div>
          ))}
        </div>
        <div className="text-xs text-gray-400 mt-3">{filtered.length} customer{filtered.length !== 1 ? 's' : ''}</div>
      </div>
    </AdminLayout>
  )
}
