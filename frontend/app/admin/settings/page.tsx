'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, MapPin, Phone, Clock, Globe, Instagram, Mail } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const INITIAL_SETTINGS = {
  clinicName: 'Body Mechanic Physiotherapy Clinic',
  doctorName: 'Dr. Saima Naseem',
  tagline: 'We Heal You From Within',
  description: 'Helping you move better, feel stronger, live pain-free. Expert physiotherapy, rehab & wellness care at LDA Avenue-1, Lahore.',
  address: '487, J Block, LDA Avenue-1, Lahore, Pakistan',
  phone: '0310 497 1086',
  whatsapp: '+923004971086',
  email: 'bodymechanicphysio@gmail.com',
  instagram: '@body_mechanic_physio_clinic',
  website: 'www.bodymechanicphysio.com',
  mondayFriday: '11:00 AM – 9:00 PM',
  saturday: '11:00 AM – 9:00 PM',
  sunday: 'Closed',
  homeVisits: true,
  onlineConsultation: true,
}

type SectionProps = { title: string; icon: React.ElementType; children: React.ReactNode }

function Section({ title, icon: Icon, children }: SectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6"
    >
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
        <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
          <Icon size={16} className="text-pink-600" />
        </div>
        <h2 className="font-semibold text-slate-800">{title}</h2>
      </div>
      {children}
    </motion.div>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 ${
          checked ? 'bg-gradient-to-r from-pink-500 to-rose-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  const update = (key: keyof typeof INITIAL_SETTINGS) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setSettings((s) => ({ ...s, [key]: e.target.value }))

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl text-slate-900">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Update your clinic information and preferences</p>
        </div>
        <Button variant="primary" size="sm" onClick={handleSave} loading={saving}>
          <Save size={16} />
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Clinic Info */}
        <Section title="Clinic Information" icon={Globe}>
          <div className="space-y-4">
            <Input label="Clinic Name" value={settings.clinicName} onChange={update('clinicName')} />
            <Input label="Doctor / Lead Practitioner" value={settings.doctorName} onChange={update('doctorName')} />
            <Input label="Tagline" value={settings.tagline} onChange={update('tagline')} />
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">About / Description</label>
              <textarea
                value={settings.description}
                onChange={update('description')}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              />
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section title="Contact Details" icon={Phone}>
          <div className="space-y-4">
            <Input label="Address" value={settings.address} onChange={update('address')} />
            <Input label="Phone Number" value={settings.phone} onChange={update('phone')} />
            <Input label="WhatsApp Number" value={settings.whatsapp} onChange={update('whatsapp')} placeholder="+923004971086" />
            <Input label="Email Address" value={settings.email} onChange={update('email')} type="email" />
          </div>
        </Section>

        {/* Social */}
        <Section title="Social Media" icon={Instagram}>
          <div className="space-y-4">
            <Input label="Instagram Handle" value={settings.instagram} onChange={update('instagram')} placeholder="@body_mechanic_physio_clinic" />
            <Input label="Website URL" value={settings.website} onChange={update('website')} />
          </div>
        </Section>

        {/* Timings */}
        <Section title="Clinic Timings" icon={Clock}>
          <div className="space-y-4">
            <Input label="Monday – Friday" value={settings.mondayFriday} onChange={update('mondayFriday')} placeholder="11:00 AM – 9:00 PM" />
            <Input label="Saturday" value={settings.saturday} onChange={update('saturday')} placeholder="11:00 AM – 9:00 PM" />
            <Input label="Sunday" value={settings.sunday} onChange={update('sunday')} placeholder="Closed" />
            <div className="pt-2 space-y-1 border-t border-slate-100">
              <Toggle
                label="Home Visit Service Available"
                checked={settings.homeVisits}
                onChange={(v) => setSettings((s) => ({ ...s, homeVisits: v }))}
              />
              <Toggle
                label="Online Consultation Available"
                checked={settings.onlineConsultation}
                onChange={(v) => setSettings((s) => ({ ...s, onlineConsultation: v }))}
              />
            </div>
          </div>
        </Section>
      </div>

      {/* Save button bottom */}
      <div className="mt-8 flex justify-end">
        <Button variant="primary" size="lg" onClick={handleSave} loading={saving}>
          <Save size={18} />
          {saved ? 'All Changes Saved!' : 'Save All Settings'}
        </Button>
      </div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg font-semibold text-sm"
        >
          ✓ Settings saved successfully
        </motion.div>
      )}
    </div>
  )
}
