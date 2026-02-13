import { useState, useRef, useEffect } from 'react'
import { TreeNode, TreeLoader } from '../types/tree'
import { useTreeState } from '../hooks/useTreeState'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation'
import { VirtualTree } from './VirtualTree'
import { SelectedTags } from './SelectedTags'
import { useVirtualScroll } from '../hooks/useVirtualScroll'

export interface HierarchicalComboboxProps {
  /** Initial tree data (optional if using loader) */
  initialData?: TreeNode[]
  
  /** Async tree loader function */
  loader?: TreeLoader
  
  /** Callback when selection changes */
  onSelectionChange?: (selectedIds: string[]) => void
  
  /** Placeholder text for search input */
  placeholder?: string
  
  /** Label for the combobox */
  label?: string
  
  /** Show ancestry path in selected tags */
  showAncestryInTags?: boolean
  
  /** Height of the dropdown list */
  listHeight?: number
  
  /** Height of each list item */
  itemHeight?: number
  
  /** Disabled state */
  disabled?: boolean
  
  /** Error state */
  error?: string
}

/**
 * Hierarchical Combobox Component
 * 
 * A fully accessible, virtualized tree-based multi-select component
 * with async loading, search, and keyboard navigation.
 * 
 * Features:
 * - Async tree loading with lazy children
 * - Virtual scrolling for performance
 * - Full keyboard navigation (ARIA combobox pattern)
 * - Multi-select with indeterminate states
 * - Search with ancestry context
 * - Screen reader support
 */
export const HierarchicalCombobox = ({
  initialData = [],
  loader,
  onSelectionChange,
  placeholder = 'Search...',
  label = 'Hierarchical Selector',
  showAncestryInTags = false,
  listHeight = 300,
  itemHeight = 40,
  disabled = false,
  error,
}: HierarchicalComboboxProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const comboboxRef = useRef<HTMLDivElement>(null)

  const {
    nodes,
    flattenedNodes,
    selectedIds,
    indeterminateIds,
    loadingIds,
    errorIds,
    searchQuery,
    setSearchQuery,
    toggleExpanded,
    toggleSelection,
    clearSelection,
    retryLoad,
  } = useTreeState({
    initialData,
    loader,
    onSelectionChange,
  })

  const { scrollToIndex } = useVirtualScroll({
    itemCount: flattenedNodes.length,
    itemHeight,
    containerHeight: listHeight,
  })

  const { focusedIndex, handleKeyDown } = useKeyboardNavigation({
    nodes: flattenedNodes,
    onToggleExpand: toggleExpanded,
    onToggleSelect: toggleSelection,
    isOpen,
    onClose: () => setIsOpen(false),
    scrollToIndex,
  })

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        comboboxRef.current &&
        !comboboxRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [isOpen])

  const selectedIdsArray = Array.from(selectedIds)

  const handleInputFocus = () => {
    if (!disabled) {
      setIsOpen(true)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    if (!isOpen) {
      setIsOpen(true)
    }
  }

  const handleClearAll = () => {
    clearSelection()
  }

  const handleRemoveTag = (id: string) => {
    toggleSelection(id)
  }

  return (
    <div ref={comboboxRef} className="w-full max-w-2xl">
      {/* Label */}
      {label && (
        <label
          htmlFor="combobox-input"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          {label}
        </label>
      )}

      {/* Selected Tags */}
      {selectedIdsArray.length > 0 && (
        <div className="mb-2">
          <SelectedTags
            selectedIds={selectedIdsArray}
            nodes={nodes}
            onRemove={handleRemoveTag}
            showAncestry={showAncestryInTags}
          />
        </div>
      )}

      {/* Input Container */}
      <div
        className={`
          relative
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {/* Search Input */}
        <div className="relative">
          <input
            ref={inputRef}
            id="combobox-input"
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls="combobox-listbox"
            aria-autocomplete="list"
            aria-label={label}
            value={searchQuery}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className={`
              w-full px-4 py-2 pr-20 text-sm
              border-2 rounded-md
              focus:outline-none focus:ring-2 focus:ring-primary-500
              disabled:bg-neutral-100 disabled:cursor-not-allowed
              ${error ? 'border-red-500' : 'border-neutral-300'}
              ${isOpen ? 'border-primary-500' : 'border-neutral-300'}
            `}
          />

          {/* Icons and Buttons */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {selectedIdsArray.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                aria-label="Clear all selections"
                className="p-1 hover:bg-neutral-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={disabled}
              >
                <svg
                  className="w-4 h-4 text-neutral-500"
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
            )}

            <div className="w-px h-4 bg-neutral-300" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close dropdown' : 'Open dropdown'}
              className="p-1 hover:bg-neutral-100 rounded transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={disabled}
            >
              <svg
                className={`w-4 h-4 text-neutral-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        {/* Dropdown List */}
        {isOpen && (
          <div
            id="combobox-listbox"
            className="absolute z-10 w-full mt-1 bg-white shadow-lg rounded-md"
          >
            <VirtualTree
              nodes={flattenedNodes}
              selectedIds={selectedIds}
              indeterminateIds={indeterminateIds}
              loadingIds={loadingIds}
              errorIds={errorIds}
              focusedIndex={focusedIndex}
              onToggleExpand={toggleExpanded}
              onToggleSelect={toggleSelection}
              onRetry={retryLoad}
              height={listHeight}
              itemHeight={itemHeight}
            />
          </div>
        )}
      </div>

      {/* Selection Counter */}
      {selectedIdsArray.length > 0 && (
        <div className="mt-2 text-xs text-neutral-600" role="status" aria-live="polite">
          {selectedIdsArray.length} item{selectedIdsArray.length !== 1 ? 's' : ''} selected
        </div>
      )}
    </div>
  )
}
