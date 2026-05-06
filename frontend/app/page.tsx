'use client'

import { motion } from 'framer-motion'
import { MessageCircle, MapPin, Phone, Clock, Camera, Mail } from 'lucide-react'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import PainAssessment from '@/components/sections/PainAssessment'
import Testimonials from '@/components/sections/Testimonials'
import Button from '@/components/ui/Button'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { BOOK_WHATSAPP_URL, WHATSAPP_URL } from '@/lib/api/client'


function AboutSection() {
  return (
    <section id="about" className="section-padding bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-pink-500/20 text-pink-400 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            About Dr. Saima Naseem
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
            Expert Care You Can{' '}
            <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Trust</span>
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            Dr. Saima Naseem is a certified Sports Physiotherapist (DPT, MS SPT RU) with over 15 years of clinical experience.
            She is a member of the Pakistan Tennis Federation and a certified practitioner in Dry Needling and Dynamic Dry Cupping.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              'DPT, MS SPT RU',
              'Pakistan Tennis Federation',
              'Certified Dry Needling',
              'Dynamic Dry Cupping',
              'Sports Injury Specialist',
              'Neurological Rehab',
            ].map((cred) => (
              <div key={cred} className="flex items-center gap-2 text-sm text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                {cred}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="whatsapp"
              size="lg"
              onClick={() => window.open(BOOK_WHATSAPP_URL, '_blank')}
            >
              <MessageCircle size={18} />
              Book with Dr. Saima
            </Button>
            <a href="/about" className="inline-flex items-center gap-2 border-2 border-white/20 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-full transition-colors text-base">
              Learn More
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { title: 'Physiotherapy for All Ages', icon: '🏥' },
            { title: 'Chronic Pain Management', icon: '💊' },
            { title: 'Neurological Rehabilitation', icon: '🧠' },
            { title: 'Strength & Mobility Training', icon: '💪' },
            { title: 'Home Visit Service', icon: '🏠' },
            { title: '4+ Years Established', icon: '⭐' },
          ].map(({ title, icon }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors">
              <div className="text-3xl mb-3">{icon}</div>
              <p className="text-sm font-semibold text-white">{title}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Find Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Visit Our <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Clinic</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-5">
            {[
              { icon: MapPin, label: 'Address', value: '487, J Block, LDA Avenue-1, Lahore, Pakistan', href: 'https://maps.google.com/?q=LDA+Avenue+1+Lahore' },
              { icon: Phone, label: 'Phone / WhatsApp', value: '0310 497 1086', href: 'tel:+923104971086' },
              { icon: Clock, label: 'Clinic Hours', value: 'Monday – Saturday: 11:00 AM – 9:00 PM', href: null },
              { icon: Camera, label: 'Instagram', value: '@body_mechanic_physio_clinic', href: 'https://instagram.com/body_mechanic_physio_clinic' },
              { icon: Mail, label: 'Email', value: 'bodymechanicphysio@gmail.com', href: 'mailto:bodymechanicphysio@gmail.com' },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-pink-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-pink-600 transition-colors font-medium">
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-800 font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <Button
              variant="whatsapp"
              size="lg"
              className="w-full mt-4"
              onClick={() => window.open(BOOK_WHATSAPP_URL, '_blank')}
            >
              <MessageCircle size={18} />
              Book an Appointment on WhatsApp
            </Button>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-pink-50 h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.2!3d31.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLkDA+Avenue+1%2C+Lahore!5e0!3m2!1sen!2spk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Body Mechanic Physiotherapy Clinic Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Services />
        <PainAssessment />
        <div id="testimonials">
          <Testimonials />
        </div>
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
