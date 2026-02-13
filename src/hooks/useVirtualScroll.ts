import { useState, useCallback, useRef } from 'react'

export interface UseVirtualScrollOptions {
  itemCount: number
  itemHeight: number
  containerHeight: number
  overscan?: number
}

export interface VirtualItem {
  index: number
  start: number
  size: number
}

/**
 * Custom virtualization hook
 * Handles window-based rendering for large lists
 */
export const useVirtualScroll = (options: UseVirtualScrollOptions) => {
  const { itemCount, itemHeight, containerHeight, overscan = 3 } = options

  const [scrollTop, setScrollTop] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Calculate visible range
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / itemHeight) - overscan
  )
  const endIndex = Math.min(
    itemCount - 1,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  )

  // Generate virtual items
  const virtualItems: VirtualItem[] = []
  for (let i = startIndex; i <= endIndex; i++) {
    virtualItems.push({
      index: i,
      start: i * itemHeight,
      size: itemHeight,
    })
  }

  const totalHeight = itemCount * itemHeight

  const handleScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget
    setScrollTop(target.scrollTop)
  }, [])

  // Scroll to specific index
  const scrollToIndex = useCallback(
    (index: number, align: 'start' | 'center' | 'end' = 'start') => {
      if (!scrollRef.current) return

      let scrollTop = index * itemHeight

      if (align === 'center') {
        scrollTop -= containerHeight / 2 - itemHeight / 2
      } else if (align === 'end') {
        scrollTop -= containerHeight - itemHeight
      }

      scrollTop = Math.max(0, Math.min(scrollTop, totalHeight - containerHeight))

      scrollRef.current.scrollTop = scrollTop
    },
    [itemHeight, containerHeight, totalHeight]
  )

  return {
    virtualItems,
    totalHeight,
    scrollRef,
    handleScroll,
    scrollToIndex,
  }
}
