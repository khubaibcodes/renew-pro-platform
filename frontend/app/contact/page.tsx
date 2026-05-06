import { Metadata } from 'next'
import { MessageCircle, MapPin, Phone, Clock, Camera, Mail } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { BOOK_WHATSAPP_URL, WHATSAPP_URL } from '@/lib/api/client'

export const metadata: Metadata = {
  title: 'Contact Us | Body Mechanic Physiotherapy Clinic Lahore',
  description: 'Visit us at 487, J Block, LDA Avenue-1, Lahore. Call or WhatsApp: 0310 497 1086. Open Mon–Sat 11 AM – 9 PM.',
}

const contactItems = [
  {
    icon: MapPin,
    label: 'Address',
    value: '487, J Block, LDA Avenue-1, Lahore, Pakistan',
    href: 'https://maps.google.com/?q=LDA+Avenue+1+Lahore+Pakistan',
    linkLabel: 'Get Directions',
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '0310 497 1086',
    href: 'tel:+923104971086',
    linkLabel: 'Call Now',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'bodymechanicphysio@gmail.com',
    href: 'mailto:bodymechanicphysio@gmail.com',
    linkLabel: 'Send Email',
  },
  {
    icon: Camera,
    label: 'Instagram',
    value: '@body_mechanic_physio_clinic',
    href: 'https://instagram.com/body_mechanic_physio_clinic',
    linkLabel: 'Follow Us',
  },
  {
    icon: Clock,
    label: 'Clinic Hours',
    value: 'Monday – Saturday: 11:00 AM – 9:00 PM',
    href: null,
    linkLabel: null,
  },
]

const faqs = [
  { q: 'Do I need a referral to book?', a: 'No referral needed! Simply message us on WhatsApp and we\'ll book your appointment directly.' },
  { q: 'Do you offer home visits?', a: 'Yes! We offer home physiotherapy sessions for patients with limited mobility or those who prefer treatment at home.' },
  { q: 'What should I wear to my appointment?', a: 'Wear comfortable, loose-fitting clothing that allows easy access to the area being treated.' },
  { q: 'How long is each session?', a: 'Initial assessments are typically 45–60 minutes. Follow-up sessions are 30–45 minutes depending on the treatment plan.' },
  { q: 'Do you treat children?', a: 'Yes! We offer Kids Fitness Programs and paediatric physiotherapy for children of all ages.' },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">Get In Touch</span>
            <h1 className="font-serif text-5xl text-slate-900 mb-5">Contact Us</h1>
            <p className="text-lg text-slate-600">We&apos;d love to hear from you. Book an appointment, ask a question, or just say hello!</p>
          </div>
        </section>

        {/* Main content */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
            {/* Contact details */}
            <div>
              <h2 className="font-serif text-3xl text-slate-900 mb-8">Find Us</h2>
              <div className="space-y-5 mb-10">
                {contactItems.map(({ icon: Icon, label, value, href, linkLabel }) => (
                  <div key={label} className="flex items-start gap-4 p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-100">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-pink-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
                      <p className="text-slate-800 font-medium text-sm">{value}</p>
                      {href && linkLabel && (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-xs text-pink-600 hover:text-pink-700 font-semibold mt-1 inline-block">
                          {linkLabel} →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href={BOOK_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg text-base"
              >
                <MessageCircle size={20} />
                Book Appointment on WhatsApp
              </a>
            </div>

            {/* Map + quick message */}
            <div className="space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-pink-50 h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.18!3d31.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919046655555555%3A0x0!2sLDA+Avenue+1%2C+Lahore!5e0!3m2!1sen!2spk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Body Mechanic Clinic Location"
                />
              </div>

              {/* Quick WhatsApp message options */}
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border border-pink-100">
                <h3 className="font-semibold text-slate-800 mb-4">Quick Message</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Book an Appointment', msg: 'Hi! I would like to book a physiotherapy appointment.' },
                    { label: 'Ask About Services', msg: 'Hi! I would like to know more about your physiotherapy services.' },
                    { label: 'Enquire Home Visit', msg: 'Hi! I\'m interested in your home physiotherapy visit service.' },
                    { label: 'Ask About Pricing', msg: 'Hi! Could you please share details about your session prices?' },
                  ].map(({ label, msg }) => (
                    <a
                      key={label}
                      href={WHATSAPP_URL(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full bg-white hover:bg-green-50 border border-slate-100 hover:border-green-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:text-green-700 transition-all"
                    >
                      {label}
                      <MessageCircle size={15} className="text-green-500" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 px-4 bg-gradient-to-br from-pink-50 to-rose-50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">FAQs</span>
              <h2 className="font-serif text-4xl text-slate-900">Common Questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map(({ q, a }) => (
                <div key={q} className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
                  <h3 className="font-semibold text-slate-800 mb-2">{q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
