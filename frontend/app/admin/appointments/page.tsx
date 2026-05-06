'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Phone, MessageCircle, Filter, Search } from 'lucide-react'
import { SkeletonRow } from '@/components/ui/LoadingSpinner'
import { WHATSAPP_URL } from '@/lib/api/client'

const MOCK_APPOINTMENTS = [
  { id: '1', name: 'Ahmed Raza', phone: '0300-1234567', service: 'Sports Rehabilitation', time: '10:00 AM', date: '2026-04-26', status: 'confirmed', note: 'Knee injury' },
  { id: '2', name: 'Fatima Khan', phone: '0321-9876543', service: 'Pain Management', time: '11:30 AM', date: '2026-04-26', status: 'pending', note: 'Chronic back pain' },
  { id: '3', name: 'Usman Malik', phone: '0333-5551234', service: 'Post-Surgery Rehab', time: '02:00 PM', date: '2026-04-26', status: 'completed', note: 'Shoulder surgery' },
  { id: '4', name: 'Sara Ahmed', phone: '0311-7778888', service: 'Kids Fitness', time: '04:00 PM', date: '2026-04-26', status: 'pending', note: 'Weekly program' },
  { id: '5', name: 'Ali Hassan', phone: '0345-2223333', service: 'Kinesiology Taping', time: '05:30 PM', date: '2026-04-26', status: 'confirmed', note: 'Ankle support' },
  { id: '6', name: 'Zara Tariq', phone: '0312-4445555', service: 'Wellness & Fitness', time: '07:00 PM', date: '2026-04-26', status: 'pending', note: 'Weight management' },
]

type Appointment = typeof MOCK_APPOINTMENTS[number]
type Status = 'all' | 'pending' | 'confirmed' | 'completed'

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-pink-100 text-pink-700',
  completed: 'bg-slate-100 text-slate-600',
}

const STATUS_OPTIONS: Status[] = ['all', 'pending', 'confirmed', 'completed']

export default function AdminAppointmentsPage() {
  const [filter, setFilter] = useState<Status>('all')
  const [search, setSearch] = useState('')
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS)
  const [loading] = useState(false)

  const filtered = appointments.filter((a) => {
    const matchStatus = filter === 'all' || a.status === filter
    const matchSearch =
      search === '' ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.service.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const updateStatus = (id: string, status: string) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
  }

  const counts = {
    all: appointments.length,
    pending: appointments.filter((a) => a.status === 'pending').length,
    confirmed: appointments.filter((a) => a.status === 'confirmed').length,
    completed: appointments.filter((a) => a.status === 'completed').length,
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl text-slate-900">Appointments</h1>
        <p className="text-slate-500 text-sm mt-1">Manage and track all patient appointment requests</p>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
              filter === s
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-pink-300'
            }`}
          >
            {s} ({counts[s]})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by patient name or service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 max-w-md"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {['Patient', 'Service', 'Date & Time', 'Note', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-6">
                      <SkeletonRow />
                    </td>
                  </tr>
                ))
              : filtered.map((appt, i) => (
                  <motion.tr
                    key={appt.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-slate-50 hover:bg-pink-50/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-700 font-bold text-sm">
                          {appt.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{appt.name}</p>
                          <p className="text-xs text-slate-400">{appt.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{appt.service}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-slate-800">{appt.date}</p>
                      <p className="text-xs text-slate-400">{appt.time}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 max-w-[160px] truncate">{appt.note}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_STYLES[appt.status]}`}>
                        {appt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <a
                          href={WHATSAPP_URL(`Hi ${appt.name}, this is Body Mechanic Physiotherapy Clinic. We're confirming your ${appt.service} appointment on ${appt.date} at ${appt.time}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 hover:bg-green-50 rounded-lg transition-colors text-slate-400 hover:text-green-600"
                          title="Message on WhatsApp"
                        >
                          <MessageCircle size={15} />
                        </a>
                        {appt.status === 'pending' && (
                          <button
                            onClick={() => updateStatus(appt.id, 'confirmed')}
                            className="px-2.5 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        {appt.status === 'confirmed' && (
                          <button
                            onClick={() => updateStatus(appt.id, 'completed')}
                            className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <Calendar size={40} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium">No appointments found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
