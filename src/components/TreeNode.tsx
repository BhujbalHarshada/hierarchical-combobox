import { FlattenedNode } from '../types/tree'
import { Checkbox } from './Checkbox'

export interface TreeNodeProps {
  node: FlattenedNode
  isSelected: boolean
  isIndeterminate: boolean
  isFocused: boolean
  isLoading: boolean
  hasError: boolean
  onToggleExpand: (nodeId: string) => void
  onToggleSelect: (nodeId: string) => void
  onRetry: (nodeId: string) => void
  style?: React.CSSProperties
}

/**
 * Individual tree node component
 * Handles rendering, selection, and expansion
 */
export const TreeNodeComponent = ({
  node,
  isSelected,
  isIndeterminate,
  isFocused,
  isLoading,
  hasError,
  onToggleExpand,
  onToggleSelect,
  onRetry,
  style,
}: TreeNodeProps) => {
  const hasChildren = node.hasChildren || (node.children && node.children.length > 0)
  const indentWidth = node.level * 24 // 24px per level

  const handleExpandClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (hasError) {
      onRetry(node.id)
    } else {
      onToggleExpand(node.id)
    }
  }

  const handleCheckboxChange = () => {
    onToggleSelect(node.id)
  }

  return (
    <div
      role="option"
      aria-selected={isSelected}
      aria-expanded={hasChildren ? node.isExpanded : undefined}
      aria-level={node.level + 1}
      aria-label={`${node.label}${isSelected ? ', selected' : ''}${isIndeterminate ? ', partially selected' : ''}`}
      className={`
        flex items-center gap-2 px-3 py-2 cursor-pointer
        transition-colors duration-150
        ${isFocused ? 'bg-primary-50 ring-2 ring-inset ring-primary-500' : 'hover:bg-neutral-50'}
        ${isSelected ? 'bg-primary-50' : ''}
      `}
      style={style}
      onClick={() => onToggleSelect(node.id)}
    >
      {/* Indentation spacer */}
      <div style={{ width: `${indentWidth}px` }} aria-hidden="true" />

      {/* Expand/collapse button */}
      {hasChildren ? (
        <button
          type="button"
          onClick={handleExpandClick}
          aria-label={node.isExpanded ? 'Collapse' : 'Expand'}
          className={`
            flex-shrink-0 w-5 h-5 flex items-center justify-center
            rounded transition-transform duration-200
            hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500
            ${node.isExpanded ? 'rotate-90' : ''}
          `}
          disabled={isLoading}
        >
          {isLoading ? (
            <svg
              className="animate-spin w-4 h-4 text-primary-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : hasError ? (
            <svg
              className="w-4 h-4 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 text-neutral-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          )}
        </button>
      ) : (
        <div className="w-5" aria-hidden="true" />
      )}

      {/* Checkbox */}
      <Checkbox
        checked={isSelected}
        indeterminate={isIndeterminate}
        onChange={handleCheckboxChange}
        aria-label={`Select ${node.label}`}
      />

      {/* Label */}
      <span className="flex-1 text-sm text-neutral-900 select-none">
        {node.label}
      </span>

      {/* Error indicator */}
      {hasError && (
        <span className="text-xs text-red-600 ml-auto">
          Failed to load
        </span>
      )}
    </div>
  )
}
