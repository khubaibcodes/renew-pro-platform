import { Metadata } from 'next'
import { MessageCircle, ArrowRight, Activity, Dumbbell, Heart, Scissors, Smile, Baby, Home } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { BOOK_WHATSAPP_URL, WHATSAPP_URL } from '@/lib/api/client'

export const metadata: Metadata = {
  title: 'Physiotherapy Services | Body Mechanic Clinic Lahore',
  description: 'Explore our full range of physiotherapy services — Pain Management, Sports Rehab, Post-Surgery, Kinesiology Taping, Wellness & Kids Fitness.',
}

const services = [
  {
    icon: Activity,
    slug: 'pain-management',
    title: 'Pain Management',
    price: 'PKR 2,500',
    tagline: 'Move without limits',
    description: 'Comprehensive pain assessment and targeted treatment for chronic and acute pain using evidence-based physiotherapy techniques, manual therapy, and dry needling.',
    features: ['Personalised treatment plans', 'Dry needling therapy', 'Manual & joint mobilisation', 'Postural correction', 'Home exercise program', 'Follow-up support'],
    conditions: ['Chronic back & neck pain', 'Headaches & migraines', 'Arthritis', 'Fibromyalgia', 'Work-related pain'],
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Dumbbell,
    slug: 'sports-rehabilitation',
    title: 'Sports Rehabilitation',
    price: 'PKR 3,500',
    tagline: 'Back to peak performance',
    description: 'Get back to peak performance with sport-specific rehabilitation programs tailored to your injury, sport, and performance goals.',
    features: ['Comprehensive injury assessment', 'Sports-specific rehab protocols', 'Performance & strength training', 'Return-to-sport grading', 'Injury prevention strategies', 'Functional movement screening'],
    conditions: ['ACL & knee injuries', 'Shoulder injuries', 'Ankle sprains', 'Muscle tears', 'Tennis & golfer\'s elbow'],
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Heart,
    slug: 'post-surgery-rehab',
    title: 'Post-Surgery Rehab',
    price: 'PKR 4,000',
    tagline: 'Safe recovery, stronger comeback',
    description: 'Safe and effective recovery programs after orthopaedic or neurological surgery to restore full function, strength, and independence.',
    features: ['Post-op care protocols', 'Oedema & swelling management', 'Scar tissue mobilisation', 'Progressive strength rebuilding', 'Range of motion restoration', 'Milestone-based progress tracking'],
    conditions: ['Knee replacement', 'Hip replacement', 'Shoulder surgery', 'Spine surgery', 'Fracture recovery'],
    color: 'from-pink-600 to-rose-600',
  },
  {
    icon: Scissors,
    slug: 'kinesiology-taping',
    title: 'Kinesiology Taping',
    price: 'PKR 1,500',
    tagline: 'Support that moves with you',
    description: 'Professional kinesiology taping for pain relief, injury support, improved circulation, and enhanced athletic performance.',
    features: ['Shoulder & rotator cuff taping', 'Knee pain support', 'Ankle stability taping', 'Wrist & elbow support', 'Postural taping', 'Lymphatic drainage taping'],
    conditions: ['Knee pain', 'Shoulder injuries', 'Ankle instability', 'Tennis elbow', 'Plantar fasciitis'],
    color: 'from-rose-400 to-pink-500',
  },
  {
    icon: Smile,
    slug: 'wellness-fitness',
    title: 'Wellness & Fitness',
    price: 'PKR 2,000',
    tagline: 'Elevate your health',
    description: 'Holistic wellness programs combining physiotherapy expertise with fitness training for a healthier, stronger, more active you.',
    features: ['Body composition assessment', 'Body fat loss programs', 'Muscle strengthening routines', 'Endurance & cardio training', 'Posture & mobility work', 'Nutrition guidance'],
    conditions: ['Weight management', 'Low fitness levels', 'Poor posture', 'Sedentary lifestyle', 'General wellness'],
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Baby,
    slug: 'kids-fitness',
    title: 'Kids Fitness Programs',
    price: 'PKR 5,000/week',
    tagline: 'Healthy habits from the start',
    description: 'Fun and effective fitness programs designed specifically for children to build coordination, strength, and healthy movement habits early in life.',
    features: ['Age-appropriate exercise plans', 'Coordination & balance training', 'Team-based activities', 'Motor skills development', 'Strength & endurance', 'Weekly progress reports'],
    conditions: ['Low fitness', 'Coordination issues', 'Posture problems', 'Developmental support', 'General fitness'],
    color: 'from-rose-500 to-pink-600',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">Our Services</span>
            <h1 className="font-serif text-5xl md:text-6xl text-slate-900 mb-5">
              Physiotherapy &{' '}
              <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Wellness</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Six expert services covering every aspect of your physical health — all led by Dr. Saima Naseem.
            </p>
            <a href={BOOK_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-4 rounded-full transition-colors shadow-lg">
              <MessageCircle size={20} />
              Book an Appointment
            </a>
          </div>
        </section>

        {/* Services grid */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto space-y-8">
            {services.map((service, i) => {
              const Icon = service.icon
              const waMsg = `Hi! I'm interested in your ${service.title} service (${service.price}). I'd like to book an appointment.`
              const isEven = i % 2 === 0
              return (
                <div
                  key={service.slug}
                  className={`grid md:grid-cols-2 gap-10 items-center p-8 rounded-3xl border border-slate-100 shadow-sm bg-gradient-to-br from-pink-50/50 to-white`}
                >
                  <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg mb-5`}>
                      <Icon size={26} className="text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="font-serif text-3xl text-slate-900">{service.title}</h2>
                      <span className="bg-pink-100 text-pink-700 text-sm font-bold px-3 py-1 rounded-full">{service.price}</span>
                    </div>
                    <p className="text-pink-600 font-semibold text-sm mb-3 italic">{service.tagline}</p>
                    <p className="text-slate-600 leading-relaxed mb-6">{service.description}</p>
                    <a
                      href={WHATSAPP_URL(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-md"
                    >
                      <MessageCircle size={17} />
                      Book This Service
                      <ArrowRight size={15} />
                    </a>
                  </div>
                  <div className={isEven ? 'md:order-2' : 'md:order-1'}>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">What&apos;s Included</p>
                        {service.features.map((f) => (
                          <div key={f} className="flex items-center gap-2 text-sm text-slate-600 mb-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                            {f}
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Conditions Treated</p>
                        {service.conditions.map((c) => (
                          <div key={c} className="flex items-center gap-2 text-sm text-slate-600 mb-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                            {c}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Home visit */}
        <section className="py-16 px-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Home size={28} className="text-white" />
            </div>
            <h2 className="font-serif text-4xl mb-4">Home Visit Service</h2>
            <p className="text-pink-100 text-lg mb-8 max-w-2xl mx-auto">
              Struggling with pain or limited mobility? We bring expert physiotherapy to your door — same quality care, in the comfort of your home.
            </p>
            <a
              href={WHATSAPP_URL("Hi! I'm interested in a home physiotherapy visit. Could you please share details about availability and pricing?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-full hover:bg-pink-50 transition-colors shadow-xl"
            >
              <MessageCircle size={20} />
              Enquire About Home Visits
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
