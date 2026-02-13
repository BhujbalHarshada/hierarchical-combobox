/**
 * Core data model for hierarchical tree structure
 */

export interface TreeNode {
  id: string
  label: string
  children?: TreeNode[]
  // Lazy loading support
  hasChildren?: boolean
  isLoading?: boolean
}

export interface FlattenedNode extends TreeNode {
  level: number
  parentId: string | null
  isExpanded: boolean
  index: number
  path: string[] // Array of ancestor IDs for ancestry context
}

export interface SelectionState {
  selectedIds: Set<string>
  indeterminateIds: Set<string>
}

export interface TreeLoaderOptions {
  delay?: number // Simulate network latency
}

/**
 * Async tree data loader interface
 */
export type TreeLoader = (
  parentId: string | null,
  options?: TreeLoaderOptions
) => Promise<TreeNode[]>
