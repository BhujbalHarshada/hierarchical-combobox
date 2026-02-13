import { useEffect, useRef } from 'react'

export interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange: () => void
  disabled?: boolean
  'aria-label'?: string
  id?: string
}

/**
 * Custom Checkbox component with indeterminate state support
 * Built from scratch without any component library
 */
export const Checkbox = ({
  checked,
  indeterminate = false,
  onChange,
  disabled = false,
  'aria-label': ariaLabel,
  id,
}: CheckboxProps) => {
  const checkboxRef = useRef<HTMLInputElement>(null)

  // Set indeterminate property programmatically
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  return (
    <div className="inline-flex items-center">
      <input
        ref={checkboxRef}
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`
          w-4 h-4 rounded border-2 cursor-pointer
          transition-colors duration-150
          ${
            disabled
              ? 'bg-neutral-100 border-neutral-300 cursor-not-allowed'
              : 'bg-white border-neutral-400 hover:border-primary-500'
          }
          ${
            checked || indeterminate
              ? 'bg-primary-500 border-primary-500'
              : ''
          }
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        `}
        style={{
          appearance: 'none',
          WebkitAppearance: 'none',
        }}
      />
      <svg
        className={`
          absolute w-4 h-4 pointer-events-none
          ${checked || indeterminate ? 'opacity-100' : 'opacity-0'}
          transition-opacity duration-150
        `}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {indeterminate ? (
          <rect x="4" y="7" width="8" height="2" fill="white" />
        ) : (
          <path
            d="M13 4L6 11L3 8"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  )
}
