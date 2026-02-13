import { TreeNode, FlattenedNode, SelectionState } from '../types/tree'

/**
 * Flatten tree structure for virtualization
 * Only includes expanded nodes for rendering
 */
export const flattenTree = (
  nodes: TreeNode[],
  expandedIds: Set<string>,
  level = 0,
  parentId: string | null = null,
  parentPath: string[] = []
): FlattenedNode[] => {
  const result: FlattenedNode[] = []
  let index = 0

  const traverse = (
    currentNodes: TreeNode[],
    currentLevel: number,
    currentParentId: string | null,
    currentPath: string[]
  ) => {
    currentNodes.forEach((node) => {
      const path = [...currentPath, node.id]
      result.push({
        ...node,
        level: currentLevel,
        parentId: currentParentId,
        isExpanded: expandedIds.has(node.id),
        index: index++,
        path,
      })

      // Only include children if node is expanded
      if (
        expandedIds.has(node.id) &&
        node.children &&
        node.children.length > 0
      ) {
        traverse(node.children, currentLevel + 1, node.id, path)
      }
    })
  }

  traverse(nodes, level, parentId, parentPath)
  return result
}

/**
 * Calculate selection state including indeterminate parents
 */
export const calculateSelectionState = (
  nodes: TreeNode[],
  selectedIds: Set<string>
): SelectionState => {
  const indeterminateIds = new Set<string>()

  const checkNode = (node: TreeNode): {
    selected: number
    total: number
  } => {
    if (!node.children || node.children.length === 0) {
      return {
        selected: selectedIds.has(node.id) ? 1 : 0,
        total: 1,
      }
    }

    let selectedCount = 0
    let totalCount = 0

    node.children.forEach((child) => {
      const childState = checkNode(child)
      selectedCount += childState.selected
      totalCount += childState.total
    })

    // Current node counts as well
    totalCount += 1

    if (selectedIds.has(node.id)) {
      selectedCount += 1
    }

    // Determine if indeterminate
    if (selectedCount > 0 && selectedCount < totalCount) {
      indeterminateIds.add(node.id)
    } else if (selectedCount === totalCount && node.children.length > 0) {
      // All children selected, parent should be selected too
      if (!selectedIds.has(node.id)) {
        indeterminateIds.add(node.id)
      }
    }

    return { selected: selectedCount, total: totalCount }
  }

  nodes.forEach((node) => checkNode(node))

  return {
    selectedIds,
    indeterminateIds,
  }
}

/**
 * Get all descendant IDs of a node
 */
export const getAllDescendantIds = (
  node: TreeNode,
  includeRoot = false
): string[] => {
  const ids: string[] = includeRoot ? [node.id] : []

  const traverse = (currentNode: TreeNode) => {
    if (currentNode.children) {
      currentNode.children.forEach((child) => {
        ids.push(child.id)
        traverse(child)
      })
    }
  }

  traverse(node)
  return ids
}

/**
 * Find node by ID in tree
 */
export const findNodeById = (
  nodes: TreeNode[],
  id: string
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node
    if (node.children) {
      const found = findNodeById(node.children, id)
      if (found) return found
    }
  }
  return null
}

/**
 * Filter tree based on search query
 * Returns nodes and their ancestors
 */
export const filterTree = (
  nodes: TreeNode[],
  query: string,
  parentPath: string[] = []
): { nodes: TreeNode[]; matchedPaths: Set<string> } => {
  const lowerQuery = query.toLowerCase()
  const matchedPaths = new Set<string>()

  const filterNodes = (
    currentNodes: TreeNode[],
    currentPath: string[]
  ): TreeNode[] => {
    const filtered: TreeNode[] = []

    currentNodes.forEach((node) => {
      const nodePath = [...currentPath, node.id]
      const matches = node.label.toLowerCase().includes(lowerQuery)

      let filteredChildren: TreeNode[] = []
      if (node.children) {
        filteredChildren = filterNodes(node.children, nodePath)
      }

      // Include node if it matches or has matching descendants
      if (matches || filteredChildren.length > 0) {
        // Mark all ancestors as matched for expansion
        nodePath.forEach((id) => matchedPaths.add(id))

        filtered.push({
          ...node,
          children: filteredChildren.length > 0 ? filteredChildren : node.children,
        })
      }
    })

    return filtered
  }

  return {
    nodes: filterNodes(nodes, parentPath),
    matchedPaths,
  }
}

/**
 * Build ancestry path string for display
 */
export const buildAncestryString = (path: string[], nodes: TreeNode[]): string => {
  const labels: string[] = []
  
  let currentNodes = nodes
  for (const id of path) {
    const node = currentNodes.find((n) => n.id === id)
    if (node) {
      labels.push(node.label)
      currentNodes = node.children || []
    }
  }
  
  return labels.join(' > ')
}
