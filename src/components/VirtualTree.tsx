import { FlattenedNode } from '../types/tree'
import { TreeNodeComponent } from './TreeNode'
import { useVirtualScroll } from '../hooks/useVirtualScroll'

export interface VirtualTreeProps {
  nodes: FlattenedNode[]
  selectedIds: Set<string>
  indeterminateIds: Set<string>
  loadingIds: Set<string>
  errorIds: Set<string>
  focusedIndex: number
  onToggleExpand: (nodeId: string) => void
  onToggleSelect: (nodeId: string) => void
  onRetry: (nodeId: string) => void
  onScroll?: (event: React.UIEvent<HTMLDivElement>) => void
  height?: number
  itemHeight?: number
}

const DEFAULT_HEIGHT = 300
const DEFAULT_ITEM_HEIGHT = 40

/**
 * Virtualized tree component
 * Only renders visible items for performance
 */
export const VirtualTree = ({
  nodes,
  selectedIds,
  indeterminateIds,
  loadingIds,
  errorIds,
  focusedIndex,
  onToggleExpand,
  onToggleSelect,
  onRetry,
  onScroll,
  height = DEFAULT_HEIGHT,
  itemHeight = DEFAULT_ITEM_HEIGHT,
}: VirtualTreeProps) => {
  const { virtualItems, totalHeight, scrollRef, handleScroll } =
    useVirtualScroll({
      itemCount: nodes.length,
      itemHeight,
      containerHeight: height,
      overscan: 5,
    })

  const combinedScrollHandler = (event: React.UIEvent<HTMLDivElement>) => {
    handleScroll(event)
    onScroll?.(event)
  }

  if (nodes.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-neutral-500 text-sm"
        style={{ height }}
        role="status"
      >
        No items found
      </div>
    )
  }

  return (
    <div
      ref={scrollRef}
      role="listbox"
      aria-multiselectable="true"
      aria-label="Tree list"
      className="overflow-auto border border-neutral-200 rounded-md bg-white"
      style={{ height }}
      onScroll={combinedScrollHandler}
      tabIndex={-1}
    >
      <div
        style={{
          height: `${totalHeight}px`,
          position: 'relative',
        }}
      >
        {virtualItems.map((virtualItem) => {
          const node = nodes[virtualItem.index]
          if (!node) return null

          const isSelected = selectedIds.has(node.id)
          const isIndeterminate = indeterminateIds.has(node.id)
          const isFocused = focusedIndex === virtualItem.index
          const isLoading = loadingIds.has(node.id)
          const hasError = errorIds.has(node.id)

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <TreeNodeComponent
                node={node}
                isSelected={isSelected}
                isIndeterminate={isIndeterminate}
                isFocused={isFocused}
                isLoading={isLoading}
                hasError={hasError}
                onToggleExpand={onToggleExpand}
                onToggleSelect={onToggleSelect}
                onRetry={onRetry}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
