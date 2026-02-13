import type { Meta, StoryObj } from '@storybook/react'
import { HierarchicalCombobox } from './HierarchicalCombobox'
import {
  generateMockTree,
  createAsyncTreeLoader,
  createLargeDataset,
  createFailingLoader,
} from '../utils/mockData'

const meta: Meta<typeof HierarchicalCombobox> = {
  title: 'Components/HierarchicalCombobox',
  component: HierarchicalCombobox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Hierarchical Combobox

A fully accessible, virtualized tree-based multi-select component with async loading, search, and keyboard navigation.

## Features

- ✅ Async tree loading with lazy children
- ✅ Virtual scrolling for performance with large datasets
- ✅ Full keyboard navigation (ARIA combobox pattern)
- ✅ Multi-select with indeterminate states
- ✅ Search with ancestry context preservation
- ✅ Screen reader support
- ✅ Error handling and retry mechanism

## Keyboard Shortcuts

- **Arrow Down/Up**: Navigate through items
- **Arrow Right**: Expand node or move to first child
- **Arrow Left**: Collapse node or move to parent
- **Enter/Space**: Toggle selection
- **Home**: Jump to first item
- **End**: Jump to last item
- **Escape**: Close dropdown
- *****: Expand all siblings at current level
        `,
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof HierarchicalCombobox>

// Basic Example
export const Basic: Story = {
  args: {
    initialData: generateMockTree(3, 3),
    label: 'Select Items',
    placeholder: 'Search items...',
  },
}

// With Async Loading
export const AsyncLoading: Story = {
  args: {
    loader: createAsyncTreeLoader(4, 4),
    label: 'Async Tree Loader',
    placeholder: 'Search async items...',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates async loading of tree nodes. Nodes load on-demand with simulated network delay.',
      },
    },
  },
}

// Large Dataset (Performance Test)
export const LargeDataset: Story = {
  args: {
    initialData: createLargeDataset(1000),
    label: 'Large Dataset (1000 items)',
    placeholder: 'Search in 1000+ items...',
    listHeight: 400,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Performance test with 1000+ items. Virtual scrolling ensures smooth performance.',
      },
    },
  },
}

// With Ancestry in Tags
export const WithAncestryTags: Story = {
  args: {
    initialData: generateMockTree(4, 3),
    label: 'With Ancestry Context',
    placeholder: 'Search...',
    showAncestryInTags: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Shows full ancestry path in selected tags (e.g., "Parent > Child > Item").',
      },
    },
  },
}

// Error Handling
export const WithErrors: Story = {
  args: {
    loader: createFailingLoader(0.3, createAsyncTreeLoader(3, 4)),
    label: 'Error Handling Demo',
    placeholder: 'Some nodes will fail to load...',
  },
  parameters: {
    docs: {
      description: {
        story:
          '30% of load attempts fail. Retry mechanism allows re-attempting failed loads.',
      },
    },
  },
}

// Disabled State
export const Disabled: Story = {
  args: {
    initialData: generateMockTree(3, 3),
    label: 'Disabled Combobox',
    placeholder: 'This is disabled...',
    disabled: true,
  },
}

// With Error Message
export const WithErrorMessage: Story = {
  args: {
    initialData: generateMockTree(3, 3),
    label: 'With Error',
    placeholder: 'Search...',
    error: 'Please select at least one item',
  },
}

// Empty State
export const EmptyState: Story = {
  args: {
    initialData: [],
    label: 'Empty State',
    placeholder: 'No items available...',
  },
}

// Custom Heights
export const CustomHeights: Story = {
  args: {
    initialData: generateMockTree(5, 3),
    label: 'Custom List Height',
    placeholder: 'Search...',
    listHeight: 500,
    itemHeight: 50,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates custom list and item heights.',
      },
    },
  },
}

// Keyboard Navigation Demo
export const KeyboardNavigation: Story = {
  args: {
    initialData: generateMockTree(4, 3),
    label: 'Keyboard Navigation Test',
    placeholder: 'Try keyboard shortcuts (see docs)...',
  },
  parameters: {
    docs: {
      description: {
        story: `
Test keyboard navigation:
- Use Arrow keys to navigate
- Space/Enter to select
- Arrow Right to expand, Left to collapse
- Home/End to jump to start/end
- Escape to close
- * to expand all siblings
        `,
      },
    },
  },
}

// High Contrast Mode
export const HighContrastMode: Story = {
  args: {
    initialData: generateMockTree(3, 3),
    label: 'High Contrast Test',
    placeholder: 'Search...',
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Test component in high contrast / dark mode scenarios.',
      },
    },
  },
}

// Loading State
export const LoadingState: Story = {
  args: {
    loader: createAsyncTreeLoader(3, 4),
    label: 'Loading States',
    placeholder: 'Expand nodes to see loading...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates loading indicators when fetching child nodes.',
      },
    },
  },
}

// Selection Callback
export const WithSelectionCallback: Story = {
  args: {
    initialData: generateMockTree(3, 3),
    label: 'With Selection Callback',
    placeholder: 'Check console for selection changes...',
    onSelectionChange: (selectedIds) => {
      console.log('Selection changed:', selectedIds)
      alert(`Selected ${selectedIds.length} items`)
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the onSelectionChange callback. Check console and alerts.',
      },
    },
  },
}
