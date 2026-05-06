'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus, Edit2, Trash2, ToggleLeft, ToggleRight,
  Activity, Dumbbell, Heart, Scissors, Smile, Baby,
} from 'lucide-react'
import { SkeletonRow } from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'

const ICONS = [Activity, Dumbbell, Heart, Scissors, Smile, Baby]

const MOCK_SERVICES = [
  { id: '1', title: 'Pain Management', price: 2500, active: true, views: 340, icon: 0, description: 'Comprehensive pain assessment and targeted treatment.' },
  { id: '2', title: 'Sports Rehabilitation', price: 3500, active: true, views: 280, icon: 1, description: 'Sport-specific rehabilitation programs.' },
  { id: '3', title: 'Post-Surgery Rehab', price: 4000, active: true, views: 210, icon: 2, description: 'Safe recovery programs after surgery.' },
  { id: '4', title: 'Kinesiology Taping', price: 1500, active: true, views: 190, icon: 3, description: 'Professional kinesiology taping.' },
  { id: '5', title: 'Wellness & Fitness', price: 2000, active: false, views: 160, icon: 4, description: 'Holistic wellness programs.' },
  { id: '6', title: 'Kids Fitness Programs', price: 5000, active: true, views: 120, icon: 5, description: 'Fun programs designed for children.' },
]

type Service = typeof MOCK_SERVICES[number]

function ServiceRow({
  service,
  onEdit,
  onDelete,
  onToggle,
}: {
  service: Service
  onEdit: (s: Service) => void
  onDelete: (id: string) => void
  onToggle: (id: string, active: boolean) => void
}) {
  const Icon = ICONS[service.icon]
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-b border-slate-50 hover:bg-pink-50/30 transition-colors"
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
            <Icon size={16} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{service.title}</p>
            <p className="text-xs text-slate-400 truncate max-w-xs">{service.description}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm font-semibold text-slate-700">PKR {service.price.toLocaleString()}</td>
      <td className="px-6 py-4 text-sm text-slate-500">{service.views} views</td>
      <td className="px-6 py-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${service.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
          {service.active ? 'Active' : 'Inactive'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggle(service.id, !service.active)}
            className="p-1.5 hover:bg-pink-50 rounded-lg transition-colors text-slate-400 hover:text-pink-600"
            title={service.active ? 'Deactivate' : 'Activate'}
          >
            {service.active ? <ToggleRight size={18} className="text-green-500" /> : <ToggleLeft size={18} />}
          </button>
          <button
            onClick={() => onEdit(service)}
            className="p-1.5 hover:bg-pink-50 rounded-lg transition-colors text-slate-400 hover:text-pink-600"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(service.id)}
            className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-500"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </motion.tr>
  )
}

export default function AdminServicesPage() {
  const [services, setServices] = useState(MOCK_SERVICES)
  const [loading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [form, setForm] = useState({ title: '', price: '', description: '' })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', price: '', description: '' })
    setModalOpen(true)
  }

  const openEdit = (s: Service) => {
    setEditing(s)
    setForm({ title: s.title, price: String(s.price), description: s.description })
    setModalOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, title: form.title, price: Number(form.price), description: form.description }
            : s
        )
      )
    } else {
      setServices((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: form.title,
          price: Number(form.price),
          description: form.description,
          active: true,
          views: 0,
          icon: 0,
        },
      ])
    }
    setModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this service?')) {
      setServices((prev) => prev.filter((s) => s.id !== id))
    }
  }

  const handleToggle = (id: string, active: boolean) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, active } : s)))
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl text-slate-900">Services</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your clinic&apos;s service offerings</p>
        </div>
        <Button variant="primary" size="sm" onClick={openCreate}>
          <Plus size={16} />
          Add Service
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {['Service', 'Price', 'Views', 'Status', 'Actions'].map((h) => (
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
                    <td colSpan={5} className="px-6">
                      <SkeletonRow />
                    </td>
                  </tr>
                ))
              : services.map((s) => (
                  <ServiceRow
                    key={s.id}
                    service={s}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                  />
                ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Service' : 'Add Service'}>
        <div className="space-y-4">
          <Input
            label="Service Name"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="e.g. Pain Management"
          />
          <Input
            label="Price (PKR)"
            type="number"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            placeholder="2500"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              placeholder="Describe this service..."
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleSave}>
              {editing ? 'Save Changes' : 'Add Service'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
