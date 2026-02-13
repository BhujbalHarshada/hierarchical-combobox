import { TreeNode } from '../types/tree'
import { findNodeById, buildAncestryString } from '../utils/treeUtils'

export interface SelectedTagsProps {
  selectedIds: string[]
  nodes: TreeNode[]
  onRemove: (id: string) => void
  showAncestry?: boolean
  maxDisplay?: number
}

/**
 * Display selected items as removable tags
 * Shows ancestry context when enabled
 */
export const SelectedTags = ({
  selectedIds,
  nodes,
  onRemove,
  showAncestry = false,
  maxDisplay = 5,
}: SelectedTagsProps) => {
  if (selectedIds.length === 0) {
    return null
  }

  const displayedIds = selectedIds.slice(0, maxDisplay)
  const remainingCount = selectedIds.length - maxDisplay

  return (
    <div className="flex flex-wrap gap-2 p-2 bg-neutral-50 rounded-md border border-neutral-200">
      {displayedIds.map((id) => {
        const node = findNodeById(nodes, id)
        if (!node) return null

        const nodePath = node.path || []
        const displayText = showAncestry
          ? buildAncestryString([...nodePath, node.id], nodes)
          : node.label

        return (
          <div
            key={id}
            className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-800 rounded text-sm"
          >
            <span className="max-w-xs truncate">{displayText}</span>
            <button
              type="button"
              onClick={() => onRemove(id)}
              aria-label={`Remove ${node.label}`}
              className="flex-shrink-0 ml-1 hover:bg-primary-200 rounded-full p-0.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        )
      })}
      {remainingCount > 0 && (
        <div className="inline-flex items-center px-2 py-1 bg-neutral-200 text-neutral-700 rounded text-sm">
          +{remainingCount} more
        </div>
      )}
    </div>
  )
}
