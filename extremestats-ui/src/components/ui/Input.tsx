import { InputHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, error, id, ...props },
  ref
) {
  const inputId = id || props.name
  return (
    <label className="block space-y-1">
      {label && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
      )}
      <input
        id={inputId}
        ref={ref}
        className={twMerge(
          clsx(
            'block w-full rounded-md border px-3 py-2 text-sm shadow-sm',
            'bg-white text-gray-900 placeholder:text-gray-400 border-gray-300',
            'dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400 dark:border-gray-700',
            'focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600',
            error ? 'border-red-300 dark:border-red-500' : '',
            className,
          )
        )}
        {...props}
      />
      {hint && !error && (
        <span className="text-xs text-gray-500">{hint}</span>
      )}
      {error && (
        <span className="text-xs text-red-600">{error}</span>
      )}
    </label>
  )
})
