'use client'

import { motion } from 'framer-motion'
import { MessageCircle, ChevronDown, Star, Users, Award, TrendingUp } from 'lucide-react'
import Button from '../ui/Button'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

const stats = [
  { icon: Users, label: 'Happy Patients', value: '900+' },
  { icon: Award, label: 'Years Experience', value: '15+' },
  { icon: TrendingUp, label: 'Success Rate', value: '95%' },
  { icon: Star, label: 'Rating', value: '5.0' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Background decorative circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-pink-100 rounded-full opacity-40 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-rose-100 rounded-full opacity-40 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-6"
          >
            <Star size={14} className="fill-pink-500 text-pink-500" />
            Lahore&apos;s Trusted Physiotherapy Clinic
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-slate-900 leading-tight mb-6"
          >
            We Heal You{' '}
            <span className="text-gradient">From Within</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg leading-relaxed"
          >
            Helping you move better, feel stronger, live pain-free.
            Expert physiotherapy, rehab &amp; wellness care by{' '}
            <strong className="text-rose-600">Dr. Saima Naseem</strong> at
            LDA Avenue-1, Lahore.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              variant="whatsapp"
              size="lg"
              onClick={() => window.open(BOOK_WHATSAPP_URL, '_blank')}
            >
              <MessageCircle size={20} />
              Book on WhatsApp
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Services
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <div className="flex justify-center mb-1">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                    <Icon size={16} className="text-pink-600" />
                  </div>
                </div>
                <p className="font-serif text-2xl font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-pink-100 to-rose-200 aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
              alt="Physiotherapy treatment at Body Mechanic Clinic"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 right-6 bg-white rounded-2xl shadow-lg px-4 py-3"
            >
              <p className="text-xs text-slate-500">Led by</p>
              <p className="font-semibold text-slate-800 text-sm">Dr. Saima Naseem</p>
              <p className="text-xs text-pink-600">Sports Physiotherapist DPT</p>
            </motion.div>

            {/* Open badge */}
            <div className="absolute bottom-6 left-6 bg-green-500 text-white rounded-xl px-4 py-2 shadow-lg">
              <p className="text-xs font-medium">Open Today</p>
              <p className="text-sm font-bold">11 AM – 9 PM</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400"
      >
        <span className="text-xs font-medium">Scroll to explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  )
}
