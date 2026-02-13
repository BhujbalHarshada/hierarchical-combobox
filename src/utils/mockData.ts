import { TreeNode, TreeLoader } from '../types/tree'

/**
 * Generate mock hierarchical data
 * Simulates API responses with configurable depth and breadth
 */
export const generateMockTree = (
  depth: number,
  breadth: number,
  parentPath = ''
): TreeNode[] => {
  if (depth === 0) return []

  return Array.from({ length: breadth }, (_, i) => {
    const id = parentPath ? `${parentPath}-${i}` : `node-${i}`
    const hasChildren = depth > 1

    return {
      id,
      label: `Item ${id}`,
      hasChildren,
      children: hasChildren
        ? generateMockTree(depth - 1, breadth, id)
        : undefined,
    }
  })
}

/**
 * Async tree loader that simulates API calls
 * Used for lazy loading demonstration
 */
export const createAsyncTreeLoader = (
  totalDepth: number,
  breadthPerLevel: number
): TreeLoader => {
  const cache = new Map<string | null, TreeNode[]>()

  return async (parentId, options = {}) => {
    const { delay = 500 } = options

    // Check cache first
    if (cache.has(parentId)) {
      await new Promise((resolve) => setTimeout(resolve, delay))
      const cached = cache.get(parentId)
      if (cached) return cached
      return []
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, delay))

    // Calculate depth based on parent ID
    const currentDepth = parentId ? parentId.split('-').length : 0
    const remainingDepth = totalDepth - currentDepth

    if (remainingDepth <= 0) {
      cache.set(parentId, [])
      return []
    }

    const nodes = Array.from({ length: breadthPerLevel }, (_, i) => {
      const id = parentId ? `${parentId}-${i}` : `node-${i}`
      return {
        id,
        label: `Item ${id}`,
        hasChildren: remainingDepth > 1,
      }
    })

    cache.set(parentId, nodes)
    return nodes
  }
}

/**
 * Create a large dataset for performance testing
 */
export const createLargeDataset = (size: number): TreeNode[] => {
  const nodes: TreeNode[] = []

  for (let i = 0; i < size; i++) {
    const hasChildren = Math.random() > 0.5 && i < size / 2
    nodes.push({
      id: `large-${i}`,
      label: `Large Dataset Item ${i}`,
      hasChildren,
      children: hasChildren
        ? Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, j) => ({
            id: `large-${i}-${j}`,
            label: `Child ${i}-${j}`,
            hasChildren: false,
          }))
        : undefined,
    })
  }

  return nodes
}

/**
 * Error simulation for edge case testing
 */
export const createFailingLoader = (
  failureRate = 0.3,
  baseLoader: TreeLoader
): TreeLoader => {
  return async (parentId, options) => {
    if (Math.random() < failureRate) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      throw new Error(`Failed to load children for ${parentId || 'root'}`)
    }
    return baseLoader(parentId, options)
  }
}
