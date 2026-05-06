import { Metadata } from 'next'
import { MessageCircle, Award, Users, Star, CheckCircle, Clock } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

export const metadata: Metadata = {
  title: 'About Dr. Saima Naseem | Body Mechanic Physiotherapy Clinic',
  description: 'Meet Dr. Saima Naseem — Sports Physiotherapist DPT, MS SPT RU with 15+ years experience in Lahore.',
}

const credentials = [
  'DPT — Doctor of Physiotherapy',
  'MS SPT RU — Masters in Sports Physiotherapy',
  'Member, Pakistan Tennis Federation',
  'Certified Dry Needling Practitioner',
  'Dynamic Dry Cupping Practitioner',
  'Sports Injury Rehabilitation Specialist',
  'Neurological Rehabilitation Expert',
  'Kinesiology Taping Certified',
]

const whyUs = [
  { icon: Award, title: 'Expert-Led Care', desc: 'All treatments supervised directly by Dr. Saima Naseem with 15+ years of clinical experience.' },
  { icon: Users, title: '900+ Happy Patients', desc: 'Trusted by hundreds of patients across Lahore with a 95% patient satisfaction rate.' },
  { icon: Star, title: 'Evidence-Based Treatment', desc: 'We use the latest physiotherapy techniques backed by current research and clinical evidence.' },
  { icon: CheckCircle, title: 'Personalised Plans', desc: 'Every patient receives a tailored treatment plan designed specifically for their condition and goals.' },
  { icon: Clock, title: 'Flexible Hours', desc: 'Open Monday to Saturday, 11 AM to 9 PM to fit around your work and family schedule.' },
  { icon: MessageCircle, title: 'Easy WhatsApp Booking', desc: 'Book your appointment instantly via WhatsApp — no long forms or phone queues.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-24 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                About Us
              </span>
              <h1 className="font-serif text-5xl md:text-6xl text-slate-900 leading-tight mb-6">
                Meet <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Dr. Saima Naseem</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                A highly qualified Sports Physiotherapist with over 15 years of experience treating patients of all ages — from elite athletes to elderly care patients. Dr. Saima founded Body Mechanic Physiotherapy Clinic with one mission: to heal you from within.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Located in the heart of LDA Avenue-1, Lahore, our clinic combines expert clinical knowledge with a warm, caring environment to help you recover, rebuild, and thrive.
              </p>
              <a
                href={BOOK_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-7 py-4 rounded-full transition-colors shadow-lg text-base"
              >
                <MessageCircle size={20} />
                Book with Dr. Saima
              </a>
            </div>

            <div className="relative">
              <div className="rounded-3xl aspect-square overflow-hidden shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80"
                  alt="Dr. Saima Naseem - Sports Physiotherapist"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex flex-col gap-2">
                    <span className="bg-white/90 text-pink-700 text-xs font-semibold px-3 py-1.5 rounded-full w-fit">Pakistan Tennis Federation Member</span>
                    <span className="bg-white/90 text-pink-700 text-xs font-semibold px-3 py-1.5 rounded-full w-fit">Certified Dry Needling Practitioner</span>
                  </div>
                </div>
              </div>
              {/* Stats floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-6 py-4 border border-pink-50">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div><p className="font-serif text-xl text-pink-600 font-bold">15+</p><p className="text-xs text-slate-500">Years Exp.</p></div>
                  <div><p className="font-serif text-xl text-pink-600 font-bold">900+</p><p className="text-xs text-slate-500">Patients</p></div>
                  <div><p className="font-serif text-xl text-pink-600 font-bold">95%</p><p className="text-xs text-slate-500">Success</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">Qualifications</span>
              <h2 className="font-serif text-4xl text-slate-900">Credentials & Certifications</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {credentials.map((c) => (
                <div key={c} className="flex items-center gap-3 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-4 border border-pink-100">
                  <CheckCircle size={18} className="text-pink-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-700">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="py-20 px-4 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block bg-pink-500/20 text-pink-400 text-sm font-semibold px-4 py-2 rounded-full mb-4">Our Promise</span>
              <h2 className="font-serif text-4xl text-white">Why Choose Body Mechanic?</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="w-11 h-11 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={22} className="text-pink-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-4xl mb-4">Ready to Start Your Recovery?</h2>
            <p className="text-pink-100 text-lg mb-8">Book your first consultation with Dr. Saima Naseem today and take the first step toward a pain-free life.</p>
            <a
              href={BOOK_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-full hover:bg-pink-50 transition-colors shadow-xl text-lg"
            >
              <MessageCircle size={22} />
              Book on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
