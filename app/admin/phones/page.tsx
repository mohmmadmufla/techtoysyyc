'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { supabase } from '@/lib/supabase'
import { PhoneForSale } from '@/lib/types'
import { Plus, X } from 'lucide-react'

const ADMIN_EMAIL = 'techtoys.contact@gmail.com'
const conditions = ['excellent', 'good', 'fair']
const inputClass = "w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"

type Condition = 'excellent' | 'good' | 'fair'
const emptyForm = { brand:'', model:'', storage:'', color:'', condition:'excellent' as Condition, price:'', description:'' }

export default function AdminPhonesPage() {
  const router = useRouter()
  const [phones, setPhones] = useState<PhoneForSale[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<typeof emptyForm>(emptyForm)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== ADMIN_EMAIL) { router.push('/login'); return }
      await fetchPhones()
    }
    load()
  }, [router])

  async function fetchPhones() {
    const { data } = await supabase.from('phones_for_sale').select('*').order('created_at', { ascending: false })
    setPhones(data || [])
    setLoading(false)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await supabase.from('phones_for_sale').insert({ ...form, price: parseFloat(form.price), sold: false })
    await fetchPhones()
    setShowForm(false)
    setForm(emptyForm)
    setSaving(false)
  }

  async function toggleSold(id: string, sold: boolean) {
    await supabase.from('phones_for_sale').update({ sold: !sold }).eq('id', id)
    setPhones(prev => prev.map(p => p.id === id ? { ...p, sold: !sold } : p))
  }

  async function deletePhone(id: string) {
    if (!confirm('Delete this listing?')) return
    await supabase.from('phones_for_sale').delete().eq('id', id)
    setPhones(prev => prev.filter(p => p.id !== id))
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900">Used Phones for Sale</h1>
          <button onClick={() => setShowForm(true)} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Add Phone
          </button>
        </div>

        <div className="space-y-3">
          {phones.length === 0 && <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-400">No phones listed yet. Add one!</div>}
          {phones.map(p => (
            <div key={p.id} className={`bg-white border rounded-2xl p-5 flex items-center justify-between gap-4 ${p.sold ? 'opacity-60 border-gray-100' : 'border-gray-200'}`}>
              <div>
                <div className="font-bold text-gray-900">{p.brand} {p.model}</div>
                <div className="text-gray-500 text-sm">{p.storage} · {p.color} · <span className="capitalize">{p.condition}</span></div>
                {p.description && <div className="text-gray-400 text-xs mt-1">{p.description}</div>}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xl font-extrabold text-orange-500">${p.price}</span>
                <button onClick={() => toggleSold(p.id, p.sold)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors ${p.sold ? 'bg-gray-100 text-gray-500 hover:bg-green-100 hover:text-green-700' : 'bg-green-100 text-green-700 hover:bg-gray-100 hover:text-gray-600'}`}>
                  {p.sold ? 'Mark Available' : 'Mark Sold'}
                </button>
                <button onClick={() => deletePhone(p.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-extrabold text-gray-900">Add Phone for Sale</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Brand *</label><input required value={form.brand} onChange={e => setForm(p => ({...p, brand: e.target.value}))} placeholder="Apple" className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Model *</label><input required value={form.model} onChange={e => setForm(p => ({...p, model: e.target.value}))} placeholder="iPhone 13" className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Storage *</label><input required value={form.storage} onChange={e => setForm(p => ({...p, storage: e.target.value}))} placeholder="128GB" className={inputClass} /></div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Color *</label><input required value={form.color} onChange={e => setForm(p => ({...p, color: e.target.value}))} placeholder="Black" className={inputClass} /></div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Condition *</label>
                <select required value={form.condition} onChange={e => setForm(p => ({...p, condition: e.target.value as Condition}))} className={inputClass}>
                  {conditions.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>
              <div><label className="block text-xs font-semibold text-gray-600 mb-1">Price ($) *</label><input type="number" required step="0.01" value={form.price} onChange={e => setForm(p => ({...p, price: e.target.value}))} placeholder="299.99" className={inputClass} /></div>
              <div className="col-span-2"><label className="block text-xs font-semibold text-gray-600 mb-1">Description</label><textarea rows={2} value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} placeholder="Optional notes about the phone..." className={`${inputClass} resize-none`} /></div>
              <div className="col-span-2 flex gap-3">
                <button type="submit" disabled={saving} className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors">
                  {saving ? 'Saving...' : 'Add Phone'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
