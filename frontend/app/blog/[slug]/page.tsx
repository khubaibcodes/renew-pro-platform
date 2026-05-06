import { Metadata } from 'next'
import { Clock, ArrowLeft, Tag, MessageCircle } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import { BOOK_WHATSAPP_URL } from '@/lib/api/client'

const POSTS: Record<string, {
  title: string; category: string; date: string; readTime: string; content: string; excerpt: string
}> = {
  '5-benefits-regular-physiotherapy': {
    title: '5 Benefits of Regular Physiotherapy You Probably Didn\'t Know',
    category: 'Wellness',
    date: 'April 10, 2026',
    readTime: '5 min read',
    excerpt: 'Regular physiotherapy sessions offer more than just pain relief.',
    content: `
## Introduction

Most people only visit a physiotherapist when something hurts. But the truth is, regular physiotherapy sessions offer a remarkable range of benefits that extend far beyond pain relief.

## 1. Improved Posture and Body Mechanics

One of the most underrated benefits of physiotherapy is posture correction. With so many of us spending hours at desks or on phones, poor posture has become an epidemic. A physiotherapist can identify muscle imbalances and create a targeted program to realign your spine and joints.

## 2. Injury Prevention

By identifying weaknesses, tightness, or movement imbalances before they cause problems, physiotherapy acts as a proactive shield against injury — especially important for athletes and active individuals.

## 3. Better Mental Wellbeing

Physical pain and limited mobility can significantly affect mental health. Physiotherapy helps break this cycle by reducing pain, improving function, and empowering patients to regain independence.

## 4. Faster Recovery From Surgery

Physiotherapy before and after surgery (known as pre-hab and rehab) dramatically speeds up recovery, reduces pain, and often leads to better functional outcomes than rest alone.

## 5. Improved Sleep Quality

Chronic pain is one of the leading causes of poor sleep. By addressing the root cause of your pain, regular physiotherapy can dramatically improve your sleep quality — and in turn, your overall health.

## Conclusion

Whether you're dealing with an existing injury or simply want to stay at your best, regular physiotherapy is one of the most powerful investments you can make in your long-term health.

**Ready to experience the benefits?** Book a session with Dr. Saima Naseem today.
    `,
  },
  'work-related-neck-pain': {
    title: 'Work-Related Neck Pain: Causes, Effects & Solutions',
    category: 'Pain Management',
    date: 'April 5, 2026',
    readTime: '4 min read',
    excerpt: 'Struggling with daily back or neck pain from desk work?',
    content: `
## The Desk Work Epidemic

Millions of office workers across Pakistan suffer from neck pain, yet most simply endure it or rely on pain medication. At Body Mechanic, we treat dozens of patients monthly for work-related neck pain — and the good news is, it's almost always treatable.

## Common Causes

- **Forward head posture** — for every inch your head moves forward, its effective weight doubles
- **Screen height** — monitors that are too low force you to look down for hours
- **Unsupported arms** — hovering your arms while typing creates constant muscle tension
- **Stress** — emotional stress causes us to unconsciously tense our neck and shoulder muscles

## Solutions From Dr. Saima

### Immediate Steps
1. Adjust your monitor to eye level
2. Take a 5-minute movement break every 45 minutes
3. Perform chin tucks — gently pull your chin back and hold for 5 seconds

### Physiotherapy Treatment
At Body Mechanic, we use a combination of manual therapy, dry needling, and targeted exercise to address the root cause of your neck pain — not just the symptoms.

## Book Your Assessment

Don't let neck pain become chronic. Early treatment is always more effective. Message us on WhatsApp to book your assessment today.
    `,
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS[slug]
  return {
    title: post ? `${post.title} | Body Mechanic Blog` : 'Blog Post | Body Mechanic',
    description: post?.excerpt ?? 'Read health tips and physiotherapy advice from Dr. Saima Naseem.',
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = POSTS[slug]

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-slate-800 mb-4">Post Not Found</h1>
            <a href="/blog" className="text-pink-600 hover:text-pink-700 font-medium">← Back to Blog</a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const paragraphs = post.content.trim().split('\n').filter(Boolean)

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <a href="/blog" className="inline-flex items-center gap-1.5 text-pink-600 hover:text-pink-700 font-medium text-sm mb-6">
              <ArrowLeft size={15} />
              Back to Blog
            </a>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center gap-1 bg-pink-100 text-pink-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                <Tag size={11} />
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-slate-500 text-xs">
                <Clock size={11} />
                {post.readTime}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-4">{post.title}</h1>
            <p className="text-slate-500 text-sm">By <strong className="text-pink-600">Dr. Saima Naseem</strong> · {post.date}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-slate prose-lg max-w-none">
              {paragraphs.map((line, i) => {
                if (line.startsWith('## ')) return <h2 key={i} className="font-serif text-2xl text-slate-900 mt-10 mb-4">{line.replace('## ', '')}</h2>
                if (line.startsWith('### ')) return <h3 key={i} className="font-semibold text-xl text-slate-800 mt-8 mb-3">{line.replace('### ', '')}</h3>
                if (line.startsWith('- ')) return <li key={i} className="text-slate-600 ml-4 list-disc mb-2">{line.replace('- ', '')}</li>
                if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) return <li key={i} className="text-slate-600 ml-4 list-decimal mb-2">{line.replace(/^\d+\. /, '')}</li>
                if (line.startsWith('**')) return <p key={i} className="text-slate-700 leading-relaxed mb-4 font-semibold">{line.replace(/\*\*/g, '')}</p>
                return <p key={i} className="text-slate-600 leading-relaxed mb-4">{line}</p>
              })}
            </div>

            {/* CTA */}
            <div className="mt-12 bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 text-center border border-pink-100">
              <h3 className="font-serif text-2xl text-slate-900 mb-3">Ready to Start Your Recovery?</h3>
              <p className="text-slate-600 mb-6">Book a consultation with Dr. Saima Naseem and take the first step toward a pain-free life.</p>
              <a
                href={BOOK_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3.5 rounded-full transition-colors shadow-lg"
              >
                <MessageCircle size={18} />
                Book on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
