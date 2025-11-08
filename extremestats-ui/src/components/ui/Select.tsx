import { SelectHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, label, id, ...props },
  ref
) {
  const selectId = id || props.name
  return (
    <label className="block space-y-1">
      {label && <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>}
      <select
        id={selectId}
        ref={ref}
        className={twMerge(
          clsx(
            'block w-full rounded-md border px-3 py-2 text-sm shadow-sm',
            'bg-white text-gray-900 border-gray-300',
            'dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700',
            'focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600',
            className,
          )
        )}
        {...props}
      />
    </label>
  )
})
