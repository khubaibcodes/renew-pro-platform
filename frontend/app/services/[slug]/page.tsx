import { Metadata } from 'next'
import { MessageCircle, ArrowLeft, CheckCircle, Activity, Dumbbell, Heart, Scissors, Smile, Baby } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { WHATSAPP_URL } from '@/lib/api/client'

const SERVICES: Record<string, {
  title: string; price: string; tagline: string; description: string
  features: string[]; conditions: string[]; icon: React.ElementType; color: string
}> = {
  'pain-management': {
    title: 'Pain Management', price: 'PKR 2,500', tagline: 'Move without limits',
    icon: Activity, color: 'from-pink-500 to-rose-500',
    description: 'Our pain management service combines the latest evidence-based physiotherapy techniques with a deep understanding of musculoskeletal anatomy to provide lasting relief from chronic and acute pain.',
    features: ['Full pain assessment & diagnosis', 'Dry needling therapy', 'Joint mobilisation & manipulation', 'Soft tissue therapy', 'Postural re-education', 'Custom home exercise program', 'Progress tracking & follow-up'],
    conditions: ['Chronic lower back pain', 'Neck pain & stiffness', 'Headaches & migraines', 'Arthritis pain', 'Fibromyalgia', 'Sciatica', 'Work-related pain'],
  },
  'sports-rehabilitation': {
    title: 'Sports Rehabilitation', price: 'PKR 3,500', tagline: 'Back to peak performance',
    icon: Dumbbell, color: 'from-rose-500 to-pink-600',
    description: 'Our sports rehabilitation program uses sport-specific protocols to get athletes back to full performance as safely and efficiently as possible, with a focus on both recovery and preventing re-injury.',
    features: ['Comprehensive injury assessment', 'Sport-specific rehab protocols', 'Strength & conditioning integration', 'Return-to-sport grading', 'Video movement analysis', 'Injury prevention strategies', 'Functional movement screening'],
    conditions: ['ACL & knee ligament injuries', 'Rotator cuff injuries', 'Ankle sprains & instability', 'Muscle tears & strains', 'Tennis & golfer\'s elbow', 'Stress fractures', 'Shin splints'],
  },
  'post-surgery-rehab': {
    title: 'Post-Surgery Rehab', price: 'PKR 4,000', tagline: 'Safe recovery, stronger comeback',
    icon: Heart, color: 'from-pink-600 to-rose-600',
    description: 'Our post-surgical rehabilitation program follows evidence-based protocols to ensure the safest, most effective recovery after orthopaedic or neurological surgery.',
    features: ['Protocol-based post-op rehab', 'Oedema & pain management', 'Scar tissue mobilisation', 'Progressive loading programs', 'Range of motion restoration', 'Functional task retraining', 'Milestone-based discharge planning'],
    conditions: ['Knee replacement', 'Hip replacement', 'Shoulder surgery (rotator cuff)', 'Spinal surgery', 'Fracture fixation', 'Ligament reconstruction', 'Nerve repair'],
  },
  'kinesiology-taping': {
    title: 'Kinesiology Taping', price: 'PKR 1,500', tagline: 'Support that moves with you',
    icon: Scissors, color: 'from-rose-400 to-pink-500',
    description: 'Applied by Dr. Saima using advanced techniques, kinesiology taping provides targeted support, reduces pain, and enhances performance without restricting movement.',
    features: ['Pain relief taping', 'Structural support taping', 'Postural correction taping', 'Lymphatic drainage taping', 'Muscle facilitation & inhibition', 'Taught to self-apply for home use'],
    conditions: ['Knee pain & patellofemoral issues', 'Shoulder impingement', 'Ankle sprains', 'Tennis & golfer\'s elbow', 'Plantar fasciitis', 'Lower back pain', 'Wrist pain'],
  },
  'wellness-fitness': {
    title: 'Wellness & Fitness', price: 'PKR 2,000', tagline: 'Elevate your health',
    icon: Smile, color: 'from-pink-500 to-rose-500',
    description: 'Our wellness & fitness programs blend physiotherapy knowledge with structured fitness training to help you achieve your health goals safely and sustainably.',
    features: ['Body composition assessment', 'Personalised fitness plan', 'Body fat loss program', 'Muscle strengthening', 'Endurance & cardio training', 'Mobility & flexibility work', 'Monthly progress reviews'],
    conditions: ['Weight management', 'Low fitness & endurance', 'Poor posture & muscle imbalances', 'Sedentary lifestyle', 'General deconditioning', 'Stress & fatigue management'],
  },
  'kids-fitness': {
    title: 'Kids Fitness Programs', price: 'PKR 5,000/week', tagline: 'Healthy habits from the start',
    icon: Baby, color: 'from-rose-500 to-pink-600',
    description: 'Our Kids Fitness Programs are designed by physiotherapy experts to make movement fun while building the strength, coordination, and healthy habits children need to thrive.',
    features: ['Age-appropriate exercise design', 'Coordination & balance games', 'Team & group activities', 'Motor skills development', 'Strength & endurance building', 'Parent progress reports', 'Fun reward system'],
    conditions: ['Low fitness levels', 'Coordination difficulties', 'Postural concerns', 'Developmental support', 'Weight management', 'General physical wellness'],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES[slug]
  return {
    title: service ? `${service.title} | Body Mechanic Physiotherapy Clinic` : 'Service | Body Mechanic',
    description: service?.description?.slice(0, 155) ?? 'Expert physiotherapy services in Lahore.',
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = SERVICES[slug]

  if (!service) {
    return (
      <>
        <Navbar />
        <main className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-slate-800 mb-4">Service Not Found</h1>
            <a href="/services" className="text-pink-600 hover:text-pink-700 font-medium">← View All Services</a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const Icon = service.icon
  const waMsg = `Hi! I'm interested in your ${service.title} service (${service.price}). I'd like to book an appointment.`

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <a href="/services" className="inline-flex items-center gap-1.5 text-pink-600 hover:text-pink-700 font-medium text-sm mb-8">
              <ArrowLeft size={15} />
              All Services
            </a>
            <div className="flex items-start gap-6">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-xl shrink-0`}>
                <Icon size={30} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="font-serif text-4xl md:text-5xl text-slate-900">{service.title}</h1>
                  <span className="bg-pink-100 text-pink-700 text-base font-bold px-4 py-1.5 rounded-full">{service.price}</span>
                </div>
                <p className="text-pink-600 font-semibold italic mb-4">{service.tagline}</p>
                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">{service.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
            {/* Features */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-100">
              <h2 className="font-serif text-2xl text-slate-900 mb-6">What&apos;s Included</h2>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle size={18} className="text-pink-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Conditions */}
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <h2 className="font-serif text-2xl text-slate-900 mb-6">Conditions We Treat</h2>
              <ul className="space-y-3">
                {service.conditions.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-slate-700">
                    <div className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Book CTA */}
          <div className="max-w-5xl mx-auto mt-10 bg-gradient-to-r from-pink-500 to-rose-600 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-3xl mb-2">Ready to Book?</h3>
              <p className="text-pink-100">Message us on WhatsApp and we&apos;ll confirm your slot within minutes.</p>
            </div>
            <a
              href={WHATSAPP_URL(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-full hover:bg-pink-50 transition-colors shadow-xl text-base whitespace-nowrap"
            >
              <MessageCircle size={20} />
              Book {service.title}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
