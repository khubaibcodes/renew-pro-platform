export default function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-6 h-6 border-2', md: 'w-12 h-12 border-4', lg: 'w-16 h-16 border-4' }
  return (
    <div className="flex items-center justify-center p-8">
      <div className={`${sizes[size]} border-pink-200 border-t-pink-600 rounded-full animate-spin`} />
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-pulse">
      <div className="w-10 h-10 bg-pink-100 rounded-xl mb-4" />
      <div className="h-7 bg-slate-100 rounded-lg w-24 mb-2" />
      <div className="h-4 bg-slate-100 rounded w-32" />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-slate-50 animate-pulse last:border-0">
      <div className="w-8 h-8 bg-pink-100 rounded-full shrink-0" />
      <div className="flex-1 space-y-1.5">
        <div className="h-4 bg-slate-100 rounded w-1/3" />
        <div className="h-3 bg-slate-100 rounded w-1/4" />
      </div>
      <div className="w-16 h-6 bg-slate-100 rounded-full" />
    </div>
  )
}
