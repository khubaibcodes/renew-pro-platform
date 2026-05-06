'use client'

import { motion } from 'framer-motion'
import { Activity, Dumbbell, Heart, Scissors, Smile, Baby, MessageCircle, ArrowRight } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { WHATSAPP_URL } from '@/lib/api/client'

const services = [
  {
    icon: Activity,
    title: 'Pain Management',
    price: 'PKR 2,500',
    description: 'Comprehensive pain assessment and targeted treatment for chronic and acute pain using evidence-based techniques.',
    features: ['Personalised treatment plans', 'Dry needling therapy', 'Manual therapy', 'Home exercise program'],
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
  },
  {
    icon: Dumbbell,
    title: 'Sports Rehabilitation',
    price: 'PKR 3,500',
    description: 'Get back to peak performance with sport-specific rehabilitation programs tailored to your injury and goals.',
    features: ['Injury assessment', 'Sports-specific rehab', 'Performance training', 'Return-to-sport protocols'],
    color: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Heart,
    title: 'Post-Surgery Rehab',
    price: 'PKR 4,000',
    description: 'Safe and effective recovery programs after surgery to restore function, strength and independence.',
    features: ['Post-op care protocols', 'Scar tissue management', 'Strength rebuilding', 'Progress tracking'],
    color: 'from-pink-600 to-rose-600',
    bg: 'bg-pink-50',
  },
  {
    icon: Scissors,
    title: 'Kinesiology Taping',
    price: 'PKR 1,500',
    description: 'Professional kinesiology taping for injury support, pain relief and improved athletic performance.',
    features: ['Shoulder, wrist & ankle taping', 'Knee pain support', 'Muscle facilitation', 'Posture correction'],
    color: 'from-rose-400 to-pink-500',
    bg: 'bg-rose-50',
  },
  {
    icon: Smile,
    title: 'Wellness & Fitness',
    price: 'PKR 2,000',
    description: 'Holistic wellness programs combining physiotherapy expertise with fitness training for a healthier you.',
    features: ['Body fat loss programs', 'Muscle strengthening', 'Endurance training', 'Posture & mobility'],
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
  },
  {
    icon: Baby,
    title: 'Kids Fitness Programs',
    price: 'PKR 5,000/week',
    description: 'Fun and effective fitness programs designed specifically for children to build healthy habits early.',
    features: ['Age-appropriate exercises', 'Coordination & balance', 'Team activities', 'Progress reports'],
    color: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-50',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Physiotherapy <span className="text-gradient">& Wellness</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From chronic pain to sports injuries, we offer expert care for every body. All services supervised by Dr. Saima Naseem.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            const waMsg = `Hi! I'm interested in your ${service.title} service (${service.price}). I'd like to book an appointment.`
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card hover className="h-full flex flex-col p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-md`}>
                    <Icon size={22} className="text-white" />
                  </div>

                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-serif text-xl text-slate-800">{service.title}</h3>
                    <span className="text-sm font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full shrink-0 ml-2">
                      {service.price}
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.description}</p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="whatsapp"
                    size="sm"
                    className="w-full"
                    onClick={() => window.open(WHATSAPP_URL(waMsg), '_blank')}
                  >
                    <MessageCircle size={16} />
                    Book This Service
                    <ArrowRight size={14} />
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Home visit callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-pink-500 to-rose-600 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="font-serif text-3xl mb-3">Home Visit Service Available</h3>
          <p className="text-pink-100 mb-6 max-w-xl mx-auto">
            Struggling with pain or limited mobility? We bring expert physiotherapy services to your home so you can recover comfortably and safely.
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => window.open(WHATSAPP_URL('Hi! I\'d like to enquire about a home visit physiotherapy session.'), '_blank')}
          >
            <MessageCircle size={18} />
            Enquire About Home Visits
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
