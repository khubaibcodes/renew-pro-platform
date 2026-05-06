'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Check, X, Plus, Trash2 } from 'lucide-react'
import { SkeletonCard } from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'

const MOCK_TESTIMONIALS = [
  { id: '1', name: 'Ahmed Raza', role: 'Sports Athlete', rating: 5, text: 'Dr. Saima is absolutely amazing! After my knee injury, I thought my sporting career was over. Her sports rehabilitation program got me back on the field in just 6 weeks.', treatment: 'Sports Rehabilitation', approved: true },
  { id: '2', name: 'Fatima Khan', role: 'Office Professional', rating: 5, text: 'I had been suffering from chronic neck and back pain due to my desk job for years. After just 4 sessions at Body Mechanic, the difference is remarkable.', treatment: 'Pain Management', approved: true },
  { id: '3', name: 'Usman Malik', role: 'Post-Surgery Patient', rating: 5, text: 'After my shoulder surgery, the post-surgery rehab program at Body Mechanic was exceptional. Dr. Saima\'s expertise made my recovery smooth and faster than expected.', treatment: 'Post-Surgery Rehab', approved: false },
  { id: '4', name: 'Sara Ahmed', role: 'Parent', rating: 5, text: 'Enrolled my 10-year-old in the Kids Fitness Program and it has been a game-changer! The sessions are fun and my son actually looks forward to them.', treatment: 'Kids Fitness', approved: false },
]

type Testimonial = typeof MOCK_TESTIMONIALS[number]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'} />
      ))}
    </div>
  )
}

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState(MOCK_TESTIMONIALS)
  const [tab, setTab] = useState<'all' | 'pending' | 'approved'>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', role: '', text: '', treatment: '', rating: '5' })
  const [loading] = useState(false)

  const filtered = testimonials.filter((t) => {
    if (tab === 'pending') return !t.approved
    if (tab === 'approved') return t.approved
    return true
  })

  const approve = (id: string) => setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, approved: true } : t)))
  const reject = (id: string) => setTestimonials((prev) => prev.filter((t) => t.id !== id))
  const remove = (id: string) => { if (confirm('Delete this testimonial?')) setTestimonials((prev) => prev.filter((t) => t.id !== id)) }

  const handleAdd = () => {
    setTestimonials((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: form.name,
        role: form.role,
        text: form.text,
        treatment: form.treatment,
        rating: Number(form.rating),
        approved: true,
      },
    ])
    setModalOpen(false)
    setForm({ name: '', role: '', text: '', treatment: '', rating: '5' })
  }

  const counts = {
    all: testimonials.length,
    pending: testimonials.filter((t) => !t.approved).length,
    approved: testimonials.filter((t) => t.approved).length,
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl text-slate-900">Testimonials</h1>
          <p className="text-slate-500 text-sm mt-1">Moderate and manage patient reviews</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          Add Review
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {(['all', 'pending', 'approved'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
              tab === t
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-pink-300'
            }`}
          >
            {t} ({counts[t]})
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-700 font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${t.approved ? 'bg-green-100 text-green-700' : 'bg-pink-100 text-pink-700'}`}>
                    {t.approved ? 'Approved' : 'Pending'}
                  </span>
                </div>

                <StarRating rating={t.rating} />
                <p className="text-slate-600 text-sm leading-relaxed mt-3 flex-1 line-clamp-4">{t.text}</p>
                <p className="text-xs text-pink-600 font-semibold mt-3 mb-4">{t.treatment}</p>

                <div className="flex gap-2 mt-auto pt-3 border-t border-slate-50">
                  {!t.approved && (
                    <button
                      onClick={() => approve(t.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors"
                    >
                      <Check size={13} /> Approve
                    </button>
                  )}
                  {!t.approved && (
                    <button
                      onClick={() => reject(t.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-colors"
                    >
                      <X size={13} /> Reject
                    </button>
                  )}
                  <button
                    onClick={() => remove(t.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
      </div>

      {/* Add modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Testimonial">
        <div className="space-y-4">
          <Input label="Patient Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Ahmed Raza" />
          <Input label="Role / Occupation" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="Sports Athlete" />
          <Input label="Treatment Received" value={form.treatment} onChange={(e) => setForm((f) => ({ ...f, treatment: e.target.value }))} placeholder="Pain Management" />
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Rating</label>
            <select
              value={form.rating}
              onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} stars</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Review Text</label>
            <textarea
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              placeholder="Patient's review..."
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleAdd}>Add Testimonial</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
