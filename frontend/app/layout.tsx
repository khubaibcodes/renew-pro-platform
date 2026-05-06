import type { Metadata } from 'next'
import './globals.css'
import Providers from './providers'
import ChatWidgetLoader from '@/components/chatbot/ChatWidgetLoader'

export const metadata: Metadata = {
  title: 'Body Mechanic Physiotherapy Clinic | Lahore',
  description:
    'Expert physiotherapy, rehabilitation, and wellness services in Lahore. Dr. Saima Naseem — helping you move better, feel stronger, live pain-free.',
  keywords: 'physiotherapy, lahore, pain management, sports rehab, dr saima naseem, body mechanic',
  openGraph: {
    title: 'Body Mechanic Physiotherapy Clinic',
    description: "We Heal You From Within — Lahore's trusted physio clinic",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Providers>
          {children}
          <ChatWidgetLoader />
        </Providers>
      </body>
    </html>
  )
}
