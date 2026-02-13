import { useState, useCallback, useEffect, useMemo } from 'react'
import { TreeNode, TreeLoader } from '../types/tree'
import {
  flattenTree,
  calculateSelectionState,
  getAllDescendantIds,
  findNodeById,
  filterTree,
} from '../utils/treeUtils'

export interface UseTreeStateOptions {
  loader?: TreeLoader
  initialData?: TreeNode[]
  onSelectionChange?: (selectedIds: string[]) => void
}

export const useTreeState = (options: UseTreeStateOptions) => {
  const { loader, initialData = [], onSelectionChange } = options

  const [nodes, setNodes] = useState<TreeNode[]>(initialData)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set())
  const [errorIds, setErrorIds] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState('')

  // Load root nodes on mount if loader is provided
  useEffect(() => {
    if (loader && nodes.length === 0) {
      void loadChildren(null)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Filter tree based on search
  const { filteredNodes, matchedPaths } = useMemo(() => {
    if (!searchQuery.trim()) {
      return { filteredNodes: nodes, matchedPaths: new Set<string>() }
    }
    const result = filterTree(nodes, searchQuery)
    return { filteredNodes: result.nodes, matchedPaths: result.matchedPaths }
  }, [nodes, searchQuery])

  // Auto-expand matched paths when searching
  useEffect(() => {
    if (matchedPaths.size > 0) {
      setExpandedIds((prev) => new Set([...prev, ...matchedPaths]))
    }
  }, [matchedPaths])

  // Flatten tree for virtualization
  const flattenedNodes = useMemo(() => {
    return flattenTree(filteredNodes, expandedIds)
  }, [filteredNodes, expandedIds])

  // Calculate selection state with indeterminate
  const selectionState = useMemo(() => {
    return calculateSelectionState(nodes, selectedIds)
  }, [nodes, selectedIds])

  // Load children for a node
  const loadChildren = useCallback(
    async (nodeId: string | null) => {
      if (!loader) return

      setLoadingIds((prev) => new Set(prev).add(nodeId || 'root'))
      setErrorIds((prev) => {
        const next = new Set(prev)
        next.delete(nodeId || 'root')
        return next
      })

      try {
        const children = await loader(nodeId)

        setNodes((prevNodes) => {
          if (nodeId === null) {
            // Root level
            return children
          }

          // Update specific node
          const updateNode = (nodes: TreeNode[]): TreeNode[] => {
            return nodes.map((node) => {
              if (node.id === nodeId) {
                return { ...node, children, isLoading: false }
              }
              if (node.children) {
                return { ...node, children: updateNode(node.children) }
              }
              return node
            })
          }

          return updateNode(prevNodes)
        })
      } catch (error) {
        console.error('Failed to load children:', error)
        setErrorIds((prev) => new Set(prev).add(nodeId || 'root'))
      } finally {
        setLoadingIds((prev) => {
          const next = new Set(prev)
          next.delete(nodeId || 'root')
          return next
        })
      }
    },
    [loader]
  )

  // Toggle node expansion
  const toggleExpanded = useCallback(
    (nodeId: string) => {
      setExpandedIds((prev) => {
        const next = new Set(prev)
        if (next.has(nodeId)) {
          next.delete(nodeId)
        } else {
          next.add(nodeId)
          
          // Load children if needed
          const node = findNodeById(nodes, nodeId)
          if (node?.hasChildren && !node.children && loader) {
            void loadChildren(nodeId)
          }
        }
        return next
      })
    },
    [nodes, loader, loadChildren]
  )

  // Toggle selection with cascade
  const toggleSelection = useCallback(
    (nodeId: string) => {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        const node = findNodeById(nodes, nodeId)

        if (!node) return next

        const isCurrentlySelected = next.has(nodeId)

        if (isCurrentlySelected) {
          // Deselect node and all descendants
          next.delete(nodeId)
          const descendants = getAllDescendantIds(node)
          descendants.forEach((id) => next.delete(id))
        } else {
          // Select node and all descendants
          next.add(nodeId)
          const descendants = getAllDescendantIds(node)
          descendants.forEach((id) => next.add(id))
        }

        // Notify parent component
        if (onSelectionChange) {
          onSelectionChange(Array.from(next))
        }

        return next
      })
    },
    [nodes, onSelectionChange]
  )

  // Clear all selections
  const clearSelection = useCallback(() => {
    setSelectedIds(new Set())
    if (onSelectionChange) {
      onSelectionChange([])
    }
  }, [onSelectionChange])

  // Retry loading after error
  const retryLoad = useCallback(
    (nodeId: string | null) => {
      void loadChildren(nodeId)
    },
    [loadChildren]
  )

  return {
    nodes: filteredNodes,
    flattenedNodes,
    expandedIds,
    selectedIds,
    indeterminateIds: selectionState.indeterminateIds,
    loadingIds,
    errorIds,
    searchQuery,
    setSearchQuery,
    toggleExpanded,
    toggleSelection,
    clearSelection,
    retryLoad,
  }
}
