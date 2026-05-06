'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import Button from '../ui/Button'
import { WHATSAPP_URL } from '@/lib/api/client'

type BodyPart = {
  id: string
  label: string
  x: number
  y: number
  conditions: string[]
  service: string
}

const bodyParts: BodyPart[] = [
  { id: 'head', label: 'Head & Neck', x: 50, y: 7, conditions: ['Neck pain', 'Cervical spondylosis', 'Headaches', 'Work-related neck pain'], service: 'Pain Management' },
  { id: 'shoulder', label: 'Shoulder', x: 27, y: 20, conditions: ['Rotator cuff injury', 'Frozen shoulder', 'Shoulder impingement', 'Dislocation'], service: 'Sports Rehabilitation' },
  { id: 'shoulder-r', label: 'Shoulder', x: 73, y: 20, conditions: ['Rotator cuff injury', 'Frozen shoulder', 'Shoulder impingement', 'Dislocation'], service: 'Sports Rehabilitation' },
  { id: 'chest', label: 'Upper Back', x: 50, y: 22, conditions: ['Upper back pain', 'Postural problems', 'Thoracic pain', 'Muscle tension'], service: 'Pain Management' },
  { id: 'elbow', label: 'Elbow & Wrist', x: 22, y: 37, conditions: ['Tennis elbow', 'Golfer\'s elbow', 'Wrist pain', 'Carpal tunnel'], service: 'Kinesiology Taping' },
  { id: 'elbow-r', label: 'Elbow & Wrist', x: 78, y: 37, conditions: ['Tennis elbow', 'Golfer\'s elbow', 'Wrist pain', 'Carpal tunnel'], service: 'Kinesiology Taping' },
  { id: 'lower-back', label: 'Lower Back', x: 50, y: 40, conditions: ['Lower back pain', 'Disc herniation', 'Sciatica', 'Lumbar strain'], service: 'Pain Management' },
  { id: 'hip', label: 'Hip', x: 38, y: 52, conditions: ['Hip pain', 'Hip flexor strain', 'Bursitis', 'Arthritis'], service: 'Post-Surgery Rehab' },
  { id: 'hip-r', label: 'Hip', x: 62, y: 52, conditions: ['Hip pain', 'Hip flexor strain', 'Bursitis', 'Arthritis'], service: 'Post-Surgery Rehab' },
  { id: 'knee', label: 'Knee', x: 37, y: 68, conditions: ['Knee pain', 'ACL injury', 'Meniscus tear', 'Patellofemoral pain'], service: 'Kinesiology Taping' },
  { id: 'knee-r', label: 'Knee', x: 63, y: 68, conditions: ['Knee pain', 'ACL injury', 'Meniscus tear', 'Patellofemoral pain'], service: 'Kinesiology Taping' },
  { id: 'ankle', label: 'Ankle & Foot', x: 37, y: 85, conditions: ['Ankle sprain', 'Plantar fasciitis', 'Achilles tendon', 'Foot pain'], service: 'Sports Rehabilitation' },
  { id: 'ankle-r', label: 'Ankle & Foot', x: 63, y: 85, conditions: ['Ankle sprain', 'Plantar fasciitis', 'Achilles tendon', 'Foot pain'], service: 'Sports Rehabilitation' },
]

export default function PainAssessment() {
  const [selected, setSelected] = useState<BodyPart | null>(null)

  const waMsg = selected
    ? `Hi! I have pain in my ${selected.label}. I'd like to book a physiotherapy assessment at Body Mechanic Clinic.`
    : ''

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Interactive Tool
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Where Does It <span className="text-gradient">Hurt?</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Click on the body part that&apos;s causing you pain to find the right treatment and book a consultation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Body diagram */}
          <div className="flex justify-center">
            <div className="relative w-64 h-[500px]">
              {/* Simplified body SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                {/* Head */}
                <ellipse cx="50" cy="8" rx="8" ry="9" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Neck */}
                <rect x="46" y="16" width="8" height="5" rx="2" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Torso */}
                <rect x="32" y="20" width="36" height="28" rx="4" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Upper arms */}
                <rect x="18" y="21" width="13" height="22" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                <rect x="69" y="21" width="13" height="22" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Forearms */}
                <rect x="16" y="44" width="11" height="18" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                <rect x="73" y="44" width="11" height="18" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Hands */}
                <ellipse cx="21" cy="65" rx="5" ry="4" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                <ellipse cx="79" cy="65" rx="5" ry="4" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Pelvis */}
                <rect x="33" y="48" width="34" height="12" rx="3" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Thighs */}
                <rect x="33" y="60" width="14" height="22" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                <rect x="53" y="60" width="14" height="22" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                {/* Calves */}
                <rect x="34" y="82" width="12" height="14" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
                <rect x="54" y="82" width="12" height="14" rx="5" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="0.5" />
              </svg>

              {/* Clickable hotspots */}
              {bodyParts.map((part) => (
                <button
                  key={part.id}
                  onClick={() => setSelected(selected?.id === part.id ? null : part)}
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                    selected?.id === part.id
                      ? 'bg-pink-500 border-pink-600 scale-150 shadow-lg shadow-pink-300'
                      : 'bg-white border-pink-400 hover:bg-pink-100 hover:scale-125'
                  }`}
                  title={part.label}
                />
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div>
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 border border-pink-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-2xl text-slate-900">{selected.label}</h3>
                    <button
                      onClick={() => setSelected(null)}
                      className="p-1.5 rounded-full hover:bg-pink-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 mb-4">Common conditions we treat:</p>
                  <ul className="space-y-2 mb-6">
                    {selected.conditions.map((c) => (
                      <li key={c} className="flex items-center gap-2 text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-pink-500 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>

                  <div className="bg-white rounded-xl p-4 mb-6 border border-pink-100">
                    <p className="text-sm text-slate-500 mb-1">Recommended Service</p>
                    <p className="font-semibold text-pink-600">{selected.service}</p>
                  </div>

                  <Button
                    variant="whatsapp"
                    size="md"
                    className="w-full"
                    onClick={() => window.open(WHATSAPP_URL(waMsg), '_blank')}
                  >
                    <MessageCircle size={18} />
                    Book Assessment for {selected.label}
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-16 text-slate-400"
                >
                  <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👆</span>
                  </div>
                  <p className="text-lg font-medium">Click a body part</p>
                  <p className="text-sm mt-1">Select where you&apos;re experiencing pain</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
