import { useCallback, useEffect, useRef, useState } from 'react'
import { FlattenedNode } from '../types/tree'

export interface UseKeyboardNavigationOptions {
  nodes: FlattenedNode[]
  onToggleExpand: (nodeId: string) => void
  onToggleSelect: (nodeId: string) => void
  isOpen: boolean
  onClose: () => void
  scrollToIndex?: (index: number) => void
}

/**
 * Custom hook for comprehensive keyboard navigation
 * Implements ARIA combobox keyboard contract
 */
export const useKeyboardNavigation = (
  options: UseKeyboardNavigationOptions
) => {
  const {
    nodes,
    onToggleExpand,
    onToggleSelect,
    isOpen,
    onClose,
    scrollToIndex,
  } = options

  const [focusedIndex, setFocusedIndex] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)

  // Reset focus when opening
  useEffect(() => {
    if (isOpen && nodes.length > 0) {
      setFocusedIndex(0)
    }
  }, [isOpen, nodes.length])

  // Scroll focused item into view
  useEffect(() => {
    if (isOpen && scrollToIndex) {
      scrollToIndex(focusedIndex)
    }
  }, [focusedIndex, isOpen, scrollToIndex])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!isOpen || nodes.length === 0) return

      const currentNode = nodes[focusedIndex]

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault()
          setFocusedIndex((prev) => Math.min(prev + 1, nodes.length - 1))
          break

        case 'ArrowUp':
          event.preventDefault()
          setFocusedIndex((prev) => Math.max(prev - 1, 0))
          break

        case 'ArrowRight':
          event.preventDefault()
          if (currentNode) {
            if (
              !currentNode.isExpanded &&
              (currentNode.hasChildren || currentNode.children)
            ) {
              // Expand node
              onToggleExpand(currentNode.id)
            } else if (currentNode.isExpanded && nodes[focusedIndex + 1]) {
              // Move to first child
              setFocusedIndex(focusedIndex + 1)
            }
          }
          break

        case 'ArrowLeft':
          event.preventDefault()
          if (currentNode) {
            if (currentNode.isExpanded) {
              // Collapse node
              onToggleExpand(currentNode.id)
            } else if (currentNode.parentId) {
              // Move to parent
              const parentIndex = nodes.findIndex(
                (n) => n.id === currentNode.parentId
              )
              if (parentIndex !== -1) {
                setFocusedIndex(parentIndex)
              }
            }
          }
          break

        case 'Enter':
        case ' ':
          event.preventDefault()
          if (currentNode) {
            onToggleSelect(currentNode.id)
          }
          break

        case 'Home':
          event.preventDefault()
          setFocusedIndex(0)
          break

        case 'End':
          event.preventDefault()
          setFocusedIndex(nodes.length - 1)
          break

        case 'Escape':
          event.preventDefault()
          onClose()
          break

        case '*':
          event.preventDefault()
          // Expand all siblings at current level
          if (currentNode) {
            const siblingsAtLevel = nodes.filter(
              (n) => n.level === currentNode.level
            )
            siblingsAtLevel.forEach((node) => {
              if (!node.isExpanded && (node.hasChildren || node.children)) {
                onToggleExpand(node.id)
              }
            })
          }
          break

        default:
          break
      }
    },
    [
      isOpen,
      nodes,
      focusedIndex,
      onToggleExpand,
      onToggleSelect,
      onClose,
    ]
  )

  return {
    focusedIndex,
    setFocusedIndex,
    handleKeyDown,
    listRef,
  }
}
