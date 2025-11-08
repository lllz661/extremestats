import { PropsWithChildren, ThHTMLAttributes, TdHTMLAttributes, HTMLAttributes } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function Table({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={twMerge(clsx('overflow-x-auto', className))}>
      <table className="min-w-full text-sm">
        {children}
      </table>
    </div>
  )
}

export function THead({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <thead className={twMerge(clsx('bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300 sticky top-0 z-10 shadow-sm', className))}>{children}</thead>
}

export function TR({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <tr className={twMerge(clsx('border-t last:border-b odd:bg-white even:bg-gray-50/60 dark:odd:bg-gray-800 dark:even:bg-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors', className))}>{children}</tr>
}

export function TH(props: ThHTMLAttributes<HTMLTableCellElement>) {
  const { className, ...rest } = props
  return <th className={twMerge(clsx('px-4 py-2 text-left font-semibold', className))} {...rest} />
}

export function TD(props: TdHTMLAttributes<HTMLTableCellElement>) {
  const { className, ...rest } = props
  return <td className={twMerge(clsx('px-4 py-2 align-middle', className))} {...rest} />
}

export function TableToolbar({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={twMerge(clsx('flex items-center justify-between gap-3 p-4', className))}>{children}</div>
}

export function TableEmpty({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <div className={twMerge(clsx('p-6 text-center text-gray-500', className))}>{children}</div>
}
