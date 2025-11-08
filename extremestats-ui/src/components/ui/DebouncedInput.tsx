import { InputHTMLAttributes, useEffect, useState } from 'react'
import { Input } from './Input'

export type DebouncedInputProps = InputHTMLAttributes<HTMLInputElement> & {
  value: string
  onValueChange: (v: string) => void
  debounce?: number
  label?: string
}

export function DebouncedInput({ value, onValueChange, debounce = 350, label, ...props }: DebouncedInputProps) {
  const [inner, setInner] = useState(value)

  useEffect(() => setInner(value), [value])

  useEffect(() => {
    const t = setTimeout(() => {
      if (inner !== value) onValueChange(inner)
    }, debounce)
    return () => clearTimeout(t)
  }, [inner, value, debounce, onValueChange])

  return (
    <Input
      label={label}
      value={inner}
      onChange={(e) => setInner(e.target.value)}
      {...props}
    />
  )
}
