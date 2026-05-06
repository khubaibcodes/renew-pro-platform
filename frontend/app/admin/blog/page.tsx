'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Calendar } from 'lucide-react'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import { SkeletonRow } from '@/components/ui/LoadingSpinner'

const MOCK_POSTS = [
  { id: '1', title: '5 Benefits of Regular Physiotherapy', slug: '5-benefits-regular-physiotherapy', category: 'Wellness', published: true, views: 342, date: '2026-04-10', excerpt: 'Regular physiotherapy sessions offer more than just pain relief...' },
  { id: '2', title: 'Work-Related Neck Pain: Causes & Solutions', slug: 'work-related-neck-pain', category: 'Pain Management', published: true, views: 218, date: '2026-04-05', excerpt: 'Struggling with daily back or neck pain from desk work?...' },
  { id: '3', title: 'How to Analyse Your Sitting Posture', slug: 'analyse-sitting-posture', category: 'Tips', published: true, views: 189, date: '2026-03-28', excerpt: 'Your posture at work could be causing more damage than you think...' },
  { id: '4', title: 'Kinesiology Taping: What It Is and How It Helps', slug: 'kinesiology-taping-guide', category: 'Treatments', published: false, views: 0, date: '2026-04-20', excerpt: 'Whether it\'s your shoulder, wrist or ankle — we\'ve got you covered...' },
  { id: '5', title: 'Ramadan Fitness Challenge Guide', slug: 'ramadan-fitness-challenge', category: 'Fitness', published: false, views: 0, date: '2026-04-15', excerpt: 'Transform your body and elevate your spirit this Ramadan...' },
]

type Post = typeof MOCK_POSTS[number]

export default function AdminBlogPage() {
  const [posts, setPosts] = useState(MOCK_POSTS)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Post | null>(null)
  const [loading] = useState(false)
  const [form, setForm] = useState({ title: '', category: '', excerpt: '' })

  const filtered = posts.filter(
    (p) =>
      search === '' ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', category: '', excerpt: '' })
    setModalOpen(true)
  }

  const openEdit = (p: Post) => {
    setEditing(p)
    setForm({ title: p.title, category: p.category, excerpt: p.excerpt })
    setModalOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      setPosts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form } : p)))
    } else {
      setPosts((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: form.title,
          slug: form.title.toLowerCase().replace(/\s+/g, '-'),
          category: form.category,
          excerpt: form.excerpt,
          published: false,
          views: 0,
          date: new Date().toISOString().split('T')[0],
        },
      ])
    }
    setModalOpen(false)
  }

  const togglePublish = (id: string) =>
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p)))

  const deletePost = (id: string) => {
    if (confirm('Delete this post?')) setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl text-slate-900">Blog Posts</h1>
          <p className="text-slate-500 text-sm mt-1">
            {posts.filter((p) => p.published).length} published · {posts.filter((p) => !p.published).length} drafts
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={openCreate}>
          <Plus size={16} />
          New Post
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 max-w-sm"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {['Post', 'Category', 'Date', 'Views', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i}><td colSpan={6} className="px-6"><SkeletonRow /></td></tr>
                ))
              : filtered.map((post, i) => (
                  <motion.tr
                    key={post.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-slate-50 hover:bg-pink-50/30 transition-colors"
                  >
                    <td className="px-6 py-4 max-w-xs">
                      <p className="font-semibold text-slate-800 text-sm truncate">{post.title}</p>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{post.excerpt}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-semibold">{post.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <Calendar size={13} />
                        {post.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{post.views}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${post.published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => togglePublish(post.id)}
                          className="p-1.5 hover:bg-pink-50 rounded-lg transition-colors text-slate-400 hover:text-pink-600"
                          title={post.published ? 'Unpublish' : 'Publish'}
                        >
                          {post.published ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                        <button
                          onClick={() => openEdit(post)}
                          className="p-1.5 hover:bg-pink-50 rounded-lg transition-colors text-slate-400 hover:text-pink-600"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => deletePost(post.id)}
                          className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Post' : 'New Blog Post'}>
        <div className="space-y-4">
          <Input label="Post Title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. 5 Benefits of Physiotherapy" />
          <Input label="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} placeholder="e.g. Wellness, Pain Management" />
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1.5">Excerpt</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              placeholder="Short description of the post..."
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={handleSave}>
              {editing ? 'Save Changes' : 'Create Post'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
