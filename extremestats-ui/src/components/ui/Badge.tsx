import { PropsWithChildren } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function Badge({ children, className, color = 'gray' }: PropsWithChildren<{ className?: string; color?: 'gray'|'green'|'red'|'blue' }>) {
  const colors = {
    gray: 'bg-gray-100 text-gray-800 ring-gray-200',
    green: 'bg-green-100 text-green-800 ring-green-200',
    red: 'bg-red-100 text-red-800 ring-red-200',
    blue: 'bg-blue-100 text-blue-800 ring-blue-200',
  }
  return (
    <span className={twMerge(clsx('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', colors[color], className))}>
      {children}
    </span>
  )
}
