'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import ChatMessage, { Message } from './ChatMessage'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

const QUICK_REPLIES = [
  'What services do you offer?',
  'How do I book an appointment?',
  'What are your clinic timings?',
  'Where are you located?',
]

const FAQ_RESPONSES: Record<string, string> = {
  services: `We offer 6 main services:\n• Pain Management (PKR 2,500)\n• Sports Rehabilitation (PKR 3,500)\n• Post-Surgery Rehab (PKR 4,000)\n• Kinesiology Taping (PKR 1,500)\n• Wellness & Fitness (PKR 2,000)\n• Kids Fitness Programs (PKR 5,000/week)\n\nHome visits are also available!`,
  book: `To book an appointment, simply click the WhatsApp button below and send us a message. We'll get back to you promptly to confirm your slot! 😊`,
  timing: `Our clinic is open:\n🕐 Monday – Saturday: 11 AM – 9 PM\n📍 487, J Block, LDA Avenue-1, Lahore`,
  location: `We're located at:\n📍 487, J Block, LDA Avenue-1, Lahore, Pakistan\n\nEasy to find — just off the main LDA Avenue road!`,
  default: `Thank you for your question! For detailed assistance, please message us on WhatsApp and our team will respond promptly. Dr. Saima Naseem and her team are here to help you! 😊`,
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('service') || lower.includes('treatment') || lower.includes('offer')) return FAQ_RESPONSES.services
  if (lower.includes('book') || lower.includes('appointment') || lower.includes('schedule')) return FAQ_RESPONSES.book
  if (lower.includes('time') || lower.includes('hour') || lower.includes('open') || lower.includes('timing')) return FAQ_RESPONSES.timing
  if (lower.includes('location') || lower.includes('address') || lower.includes('where') || lower.includes('lda')) return FAQ_RESPONSES.location
  return FAQ_RESPONSES.default
}

const INITIAL_MESSAGE: Message = {
  id: '0',
  role: 'assistant',
  content: `Hi! 👋 I'm the Body Mechanic assistant. I can help you with information about our services, timings, and booking appointments.\n\nHow can I assist you today?`,
  timestamp: new Date(),
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600))

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getBotResponse(text),
      timestamp: new Date(),
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, botMsg])
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
            style={{ height: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-pink-500 to-rose-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Body Mechanic Assistant</p>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <p className="text-pink-100 text-xs">Online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X size={18} className="text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-3 py-2 flex gap-2 overflow-x-auto bg-white border-t border-slate-100">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="shrink-0 text-xs bg-pink-50 text-pink-700 px-3 py-1.5 rounded-full hover:bg-pink-100 transition-colors font-medium border border-pink-100"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* WhatsApp shortcut */}
            <div className="px-3 py-2 bg-white border-t border-slate-100">
              <button
                onClick={() => window.open(BOOK_WHATSAPP_URL, '_blank')}
                className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 rounded-xl transition-colors"
              >
                <MessageCircle size={15} />
                Book via WhatsApp
              </button>
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Type a message..."
                className="flex-1 bg-slate-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center disabled:opacity-40 hover:from-pink-600 hover:to-rose-700 transition-all"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((o) => !o)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 shadow-xl flex items-center justify-center hover:shadow-pink-300 hover:shadow-2xl transition-shadow"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={24} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
