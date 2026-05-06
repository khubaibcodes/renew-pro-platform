import { Metadata } from 'next'
import { Clock, ArrowRight, Tag } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'

export const metadata: Metadata = {
  title: 'Blog & Health Tips | Body Mechanic Physiotherapy Clinic',
  description: 'Expert physiotherapy tips, pain management advice, and wellness guides from Dr. Saima Naseem.',
}

const posts = [
  {
    slug: '5-benefits-regular-physiotherapy',
    title: '5 Benefits of Regular Physiotherapy You Probably Didn\'t Know',
    excerpt: 'Regular physiotherapy sessions offer more than just pain relief. From improved posture to better mental wellbeing, discover why physio should be part of your routine.',
    category: 'Wellness',
    date: 'April 10, 2026',
    readTime: '5 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
  },
  {
    slug: 'work-related-neck-pain',
    title: 'Work-Related Neck Pain: Causes, Effects & Solutions',
    excerpt: 'Struggling with daily back or neck pain from desk work? These issues can affect your productivity and daily life. Here\'s how physiotherapy can help.',
    category: 'Pain Management',
    date: 'April 5, 2026',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80',
  },
  {
    slug: 'analyse-sitting-posture',
    title: 'How to Analyse Your Sitting Posture at Work',
    excerpt: 'Good posture vs bad posture — the difference can determine whether you spend your evenings in pain. Learn how to assess and correct your sitting position.',
    category: 'Tips',
    date: 'March 28, 2026',
    readTime: '3 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
  },
  {
    slug: 'kinesiology-taping-guide',
    title: 'Kinesiology Taping: A Complete Guide for Beginners',
    excerpt: 'Whether it\'s your shoulder, wrist, or ankle — kinesiology tape can provide immediate support and pain relief. Learn what it is and how it works.',
    category: 'Treatments',
    date: 'March 20, 2026',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600&q=80',
  },
  {
    slug: 'sports-injury-prevention',
    title: '7 Ways to Prevent Sports Injuries Before They Happen',
    excerpt: 'Prevention is always better than cure. Dr. Saima shares her top strategies for staying injury-free whether you\'re a weekend warrior or a competitive athlete.',
    category: 'Sports',
    date: 'March 15, 2026',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
  },
  {
    slug: 'physiotherapy-home-service',
    title: 'Why Home Physiotherapy Services Are a Game Changer',
    excerpt: 'Struggling with pain or limited mobility? Learn how our home physiotherapy service delivers expert care right to your door.',
    category: 'Services',
    date: 'March 5, 2026',
    readTime: '4 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
  },
]

const categories = ['All', 'Wellness', 'Pain Management', 'Tips', 'Treatments', 'Sports', 'Services']

export default function BlogPage() {
  const featured = posts.find((p) => p.featured)
  const rest = posts.filter((p) => !p.featured)

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">Health Blog</span>
            <h1 className="font-serif text-5xl text-slate-900 mb-5">
              Tips, Guides &{' '}
              <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Expert Advice</span>
            </h1>
            <p className="text-lg text-slate-600">Physiotherapy insights, wellness tips, and health guides from Dr. Saima Naseem.</p>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Category filters */}
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all ${
                    cat === 'All'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-pink-300 hover:text-pink-600'
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Featured post */}
            {featured && (
              <a
                href={`/blog/${featured.slug}`}
                className="block mb-12 group"
              >
                <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-8 md:p-12 text-white hover:shadow-2xl transition-shadow">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">Featured</span>
                    <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">{featured.category}</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl mb-4 group-hover:underline decoration-white/50">{featured.title}</h2>
                  <p className="text-pink-100 text-lg mb-6 max-w-2xl leading-relaxed">{featured.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-pink-200 text-sm">
                      <span>{featured.date}</span>
                      <span className="flex items-center gap-1"><Clock size={13} />{featured.readTime}</span>
                    </div>
                    <span className="flex items-center gap-1 font-semibold group-hover:gap-2 transition-all">
                      Read Article <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </a>
            )}

            {/* Posts grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center gap-1 bg-pink-100 text-pink-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        <Tag size={11} />
                        {post.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-slate-900 mb-3 group-hover:text-pink-600 transition-colors leading-snug">{post.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-4 border-t border-slate-50">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                    </div>
                  </div>
                </a>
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
