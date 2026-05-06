'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={BOOK_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 left-5 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-3 rounded-full shadow-xl transition-colors"
    >
      <MessageCircle size={20} />
      <span className="text-sm hidden sm:block">Book on WhatsApp</span>
    </motion.a>
  )
}
