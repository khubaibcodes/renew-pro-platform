'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Users, Calendar, Eye, TrendingUp, Activity,
  Settings, FileText, Star, BarChart2, Menu,
  LogOut, Home, ChevronRight, ArrowUp, ArrowDown,
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'

// ── Mock data ──────────────────────────────────────────────
const visitorsData = [
  { day: 'Mon', visitors: 42 }, { day: 'Tue', visitors: 67 },
  { day: 'Wed', visitors: 55 }, { day: 'Thu', visitors: 89 },
  { day: 'Fri', visitors: 103 }, { day: 'Sat', visitors: 78 },
  { day: 'Sun', visitors: 34 },
]

const serviceViews = [
  { name: 'Pain Mgmt', views: 340 },
  { name: 'Sports Rehab', views: 280 },
  { name: 'Post-Surgery', views: 210 },
  { name: 'Kinesiology', views: 190 },
  { name: 'Wellness', views: 160 },
  { name: 'Kids Fitness', views: 120 },
]

const trafficSources = [
  { name: 'Direct', value: 35, color: '#ec4899' },
  { name: 'Google', value: 28, color: '#f43f5e' },
  { name: 'Instagram', value: 22, color: '#fb7185' },
  { name: 'WhatsApp', value: 15, color: '#fda4af' },
]

const recentAppointments = [
  { name: 'Ahmed Raza', service: 'Sports Rehab', status: 'confirmed', time: '11:00 AM', phone: '0300-1234567' },
  { name: 'Fatima Khan', service: 'Pain Management', status: 'pending', time: '12:30 PM', phone: '0321-9876543' },
  { name: 'Usman Malik', service: 'Post-Surgery Rehab', status: 'completed', time: '02:00 PM', phone: '0333-5551234' },
  { name: 'Sara Ahmed', service: 'Kids Fitness', status: 'pending', time: '04:00 PM', phone: '0311-7778888' },
  { name: 'Ali Hassan', service: 'Kinesiology Taping', status: 'confirmed', time: '05:30 PM', phone: '0345-2223333' },
]

// ── Types ──────────────────────────────────────────────────
type NavItem = { id: string; label: string; icon: React.ElementType }
type StatCard = { label: string; value: string; change: string; up: boolean; icon: React.ElementType; color: string }

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'services', label: 'Services', icon: Activity },
  { id: 'testimonials', label: 'Testimonials', icon: Star },
  { id: 'blog', label: 'Blog', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const NAV_ROUTES: Record<string, string> = {
  dashboard: '/admin/dashboard',
  appointments: '/admin/appointments',
  services: '/admin/services',
  testimonials: '/admin/testimonials',
  blog: '/admin/blog',
  analytics: '/admin/dashboard',
  settings: '/admin/settings',
}

const STAT_CARDS: StatCard[] = [
  { label: 'Total Visitors', value: '1,284', change: '+12%', up: true, icon: Eye, color: 'from-pink-500 to-rose-500' },
  { label: 'Appointments', value: '47', change: '+8%', up: true, icon: Calendar, color: 'from-rose-500 to-pink-600' },
  { label: 'Active Patients', value: '912', change: '+5%', up: true, icon: Users, color: 'from-pink-600 to-rose-600' },
  { label: 'Conversion Rate', value: '3.7%', change: '-0.3%', up: false, icon: TrendingUp, color: 'from-rose-400 to-pink-500' },
]

// ── Status badge ───────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    confirmed: 'bg-green-100 text-green-700',
    pending: 'bg-pink-100 text-pink-700',
    completed: 'bg-slate-100 text-slate-600',
  }
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${map[status] ?? 'bg-slate-100 text-slate-600'}`}>
      {status}
    </span>
  )
}

// ── Sidebar ────────────────────────────────────────────────
function Sidebar({ active, open, setOpen }: {
  active: string; open: boolean; setOpen: (v: boolean) => void
}) {
  const router = useRouter()

  const navigate = (id: string) => {
    router.push(NAV_ROUTES[id] ?? '/admin/dashboard')
    setOpen(false)
  }

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-slate-900 z-40 flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-sm">BM</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Body Mechanic</p>
              <p className="text-slate-500 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === id
                  ? 'bg-pink-600 text-white shadow-lg shadow-pink-900/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon size={18} />
              {label}
              {active === id && <ChevronRight size={14} className="ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => router.push('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 text-sm font-medium transition-colors"
          >
            <LogOut size={18} />
            Back to Site
          </button>
        </div>
      </aside>
    </>
  )
}

// ── Main dashboard content ─────────────────────────────────
function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS.map(({ label, value, change, up, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
                <Icon size={18} className="text-white" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${up ? 'text-green-600' : 'text-red-500'}`}>
                {up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {change}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly visitors */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Weekly Visitors</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={visitorsData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}
                cursor={{ fill: '#fdf2f8' }}
              />
              <Bar dataKey="visitors" fill="url(#pinkGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="pinkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic sources */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={trafficSources} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {trafficSources.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {trafficSources.map(({ name, value, color }) => (
              <div key={name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span className="text-slate-600">{name}</span>
                </div>
                <span className="font-semibold text-slate-800">{value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service views + appointments */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Service views bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Top Services by Views</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={serviceViews} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none' }} cursor={{ fill: '#fdf2f8' }} />
              <Bar dataKey="views" fill="#ec4899" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent appointments */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Recent Appointments</h3>
            <button className="text-xs text-pink-600 hover:text-pink-700 font-semibold">View all</button>
          </div>
          <div className="space-y-3">
            {recentAppointments.map((appt) => (
              <div key={appt.name} className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{appt.name}</p>
                  <p className="text-xs text-slate-500">{appt.service} · {appt.time}</p>
                </div>
                <StatusBadge status={appt.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Page ───────────────────────────────────────────────────
export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const activeNav = 'dashboard'

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar active="dashboard" open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 shadow-sm px-4 md:px-8 h-16 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <Menu size={20} className="text-slate-600" />
            </button>
            <div>
              <h1 className="font-semibold text-slate-800 capitalize">{activeNav}</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Body Mechanic Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Dr. Saima Naseem</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-8">
          <DashboardContent />
        </main>
      </div>
    </div>
  )
}
