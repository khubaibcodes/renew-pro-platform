'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Menu, X, Phone } from 'lucide-react'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

const LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-pink-100' : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white text-sm font-bold">BM</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-slate-900 text-sm font-bold leading-tight">Body Mechanic</p>
              <p className="text-xs text-slate-500 leading-tight">Physiotherapy Clinic</p>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            {LINKS.map(({ label, href }) => (
              <a key={label} href={href} className="hover:text-pink-600 transition-colors relative group">
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-pink-500 rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <a href="tel:+923104971086" className="hidden sm:flex items-center gap-1.5 text-sm text-slate-600 hover:text-pink-600 transition-colors font-medium">
              <Phone size={15} />
              0310 497 1086
            </a>
            <button
              onClick={() => window.open(BOOK_WHATSAPP_URL, '_blank')}
              className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-md"
            >
              <MessageCircle size={15} />
              <span className="hidden sm:inline">Book Now</span>
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <Menu size={20} className="text-slate-700" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">BM</span>
                  </div>
                  <span className="font-serif text-slate-800 font-semibold">Body Mechanic</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                  <X size={20} className="text-slate-600" />
                </button>
              </div>
              <nav className="flex-1 p-5 space-y-1">
                {LINKS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-xl text-slate-700 hover:bg-pink-50 hover:text-pink-600 font-medium transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="p-5 border-t border-slate-100 space-y-3">
                <a href="tel:+923104971086" className="flex items-center gap-2 text-slate-600 font-medium text-sm">
                  <Phone size={16} className="text-pink-500" />
                  0310 497 1086
                </a>
                <button
                  onClick={() => { window.open(BOOK_WHATSAPP_URL, '_blank'); setMobileOpen(false) }}
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-full transition-colors"
                >
                  <MessageCircle size={17} />
                  Book on WhatsApp
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
