import { PropsWithChildren } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={twMerge(clsx('bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-card', className))}>{children}</div>
  )
}

export function CardHeader({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={twMerge(clsx('px-5 py-4 border-b border-gray-200 dark:border-gray-700', className))}>{children}</div>
}

export function CardTitle({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <h3 className={twMerge(clsx('text-lg font-semibold', className))}>{children}</h3>
}

export function CardContent({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={twMerge(clsx('px-5 py-4', className))}>{children}</div>
}
