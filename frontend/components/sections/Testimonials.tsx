'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Raza',
    role: 'Sports Athlete',
    rating: 5,
    text: 'Dr. Saima is absolutely amazing! After my knee injury, I thought my sporting career was over. Her sports rehabilitation program got me back on the field in just 6 weeks. The team is so professional and caring.',
    treatment: 'Sports Rehabilitation',
  },
  {
    name: 'Fatima Khan',
    role: 'Office Professional',
    rating: 5,
    text: 'I had been suffering from chronic neck and back pain due to my desk job for years. After just 4 sessions at Body Mechanic, the difference is remarkable. Highly recommend Dr. Saima and her team!',
    treatment: 'Pain Management',
  },
  {
    name: 'Usman Malik',
    role: 'Post-Surgery Patient',
    rating: 5,
    text: 'After my shoulder surgery, the post-surgery rehab program at Body Mechanic was exceptional. Dr. Saima\'s expertise and personalised approach made my recovery smooth and faster than expected.',
    treatment: 'Post-Surgery Rehab',
  },
  {
    name: 'Sara Ahmed',
    role: 'Parent',
    rating: 5,
    text: 'Enrolled my 10-year-old in the Kids Fitness Program and it has been a game-changer! The sessions are fun, engaging, and my son actually looks forward to them. Great work by the whole team!',
    treatment: 'Kids Fitness Programs',
  },
  {
    name: 'Dr. Bilal Hussain',
    role: 'Medical Professional',
    rating: 5,
    text: 'As a doctor myself, I refer my patients with musculoskeletal issues to Body Mechanic with full confidence. Dr. Saima Naseem\'s evidence-based approach and professionalism are outstanding.',
    treatment: 'General Physiotherapy',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  return (
    <section className="section-padding bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Patient Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            What Our <span className="text-gradient">Patients Say</span>
          </h2>
          <p className="text-lg text-slate-600">
            Real results from real people — 900+ happy patients and counting.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
            >
              <Quote size={40} className="text-pink-200 mb-4" />
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 text-lg">{testimonials[current].name}</p>
                  <p className="text-slate-500 text-sm">{testimonials[current].role}</p>
                  <span className="inline-block bg-pink-100 text-pink-600 text-xs font-semibold px-3 py-1 rounded-full mt-2">
                    {testimonials[current].treatment}
                  </span>
                </div>
                <StarRating rating={testimonials[current].rating} />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-pink-200 flex items-center justify-center hover:bg-pink-50 hover:border-pink-400 transition-colors"
            >
              <ChevronLeft size={20} className="text-pink-600" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 h-3 bg-pink-500' : 'w-3 h-3 bg-pink-200 hover:bg-pink-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-pink-200 flex items-center justify-center hover:bg-pink-50 hover:border-pink-400 transition-colors"
            >
              <ChevronRight size={20} className="text-pink-600" />
            </button>
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '900+', label: 'Patients Treated' },
            { value: '15+', label: 'Years Experience' },
            { value: '95%', label: 'Success Rate' },
            { value: '5★', label: 'Average Rating' },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white rounded-2xl shadow-md p-6 text-center border border-pink-50">
              <p className="font-serif text-3xl text-gradient font-bold">{value}</p>
              <p className="text-slate-600 text-sm mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
