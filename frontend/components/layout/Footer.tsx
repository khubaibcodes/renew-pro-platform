'use client'

import { MessageCircle, MapPin, Phone, Clock, Camera } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/api/client'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">BM</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Body Mechanic</p>
                <p className="text-slate-500 text-xs">Physiotherapy Clinic</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              We Heal You From Within — Lahore&apos;s trusted physiotherapy clinic since 2021.
            </p>
            <p className="text-xs text-slate-500 italic">&ldquo;Helping you move better, feel stronger, live pain-free.&rdquo;</p>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm">Services</p>
            <ul className="space-y-2 text-sm">
              {['Pain Management', 'Sports Rehabilitation', 'Post-Surgery Rehab', 'Kinesiology Taping', 'Wellness & Fitness', 'Kids Fitness'].map((s) => (
                <li key={s}>
                  <a href="/services" className="hover:text-pink-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm">Quick Links</p>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Dr. Saima', href: '/about' },
                { label: 'Blog & Tips', href: '/blog' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Admin Panel', href: '/admin/dashboard' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="hover:text-pink-400 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm">Contact</p>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-pink-500 mt-0.5 shrink-0" />
                <span>487, J Block, LDA Avenue-1, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-pink-500 shrink-0" />
                <a href="tel:+923104971086" className="hover:text-pink-400 transition-colors">0310 497 1086</a>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-pink-500 shrink-0" />
                <span>Mon–Sat: 11 AM – 9 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera size={14} className="text-pink-500 shrink-0" />
                <a href="https://instagram.com/body_mechanic_physio_clinic" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                  @body_mechanic_physio_clinic
                </a>
              </div>
            </div>
            <a
              href={WHATSAPP_URL("Hi! I'd like to enquire about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-green-400 hover:text-green-300 transition-colors mt-4 text-sm font-medium"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Body Mechanic Physiotherapy Clinic. All rights reserved.</p>
          <p>Supervised by Dr. Saima Naseem — DPT, MS SPT RU</p>
        </div>
      </div>
    </footer>
  )
}
