// Export main component
export { HierarchicalCombobox } from './components/HierarchicalCombobox'

// Export types
export type { TreeNode, TreeLoader, FlattenedNode, SelectionState } from './types/tree'

// Export utilities for custom implementations
export { generateMockTree, createAsyncTreeLoader, createLargeDataset } from './utils/mockData'
export { flattenTree, filterTree, findNodeById } from './utils/treeUtils'

// Export hooks for advanced usage
export { useTreeState } from './hooks/useTreeState'
export { useVirtualScroll } from './hooks/useVirtualScroll'
export { useKeyboardNavigation } from './hooks/useKeyboardNavigation'
