import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  gradient?: boolean
}

export default function Card({ hover, gradient, className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`
        rounded-2xl bg-white shadow-md border border-slate-100
        ${hover ? 'transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-pink-100' : ''}
        ${gradient ? 'bg-gradient-to-br from-pink-50 via-white to-rose-50' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
