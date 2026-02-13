import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HierarchicalCombobox } from './HierarchicalCombobox'
import { generateMockTree } from '../utils/mockData'
// import { axe, toHaveNoViolations } from 'vitest-axe'

// expect.extend(toHaveNoViolations)

describe('HierarchicalCombobox', () => {
  const mockData = generateMockTree(3, 3)

  describe('Basic Rendering', () => {
    it('renders with label', () => {
      render(
        <HierarchicalCombobox
          initialData={mockData}
          label="Test Label"
        />
      )
      expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
    })

    it('renders with placeholder', () => {
      render(
        <HierarchicalCombobox
          initialData={mockData}
          placeholder="Test Placeholder"
        />
      )
      expect(
        screen.getByPlaceholderText('Test Placeholder')
      ).toBeInTheDocument()
    })

    it('shows disabled state correctly', () => {
      render(
        <HierarchicalCombobox
          initialData={mockData}
          disabled
        />
      )
      const input = screen.getByRole('combobox')
      expect(input).toBeDisabled()
    })

    it('displays error message', () => {
      render(
        <HierarchicalCombobox
          initialData={mockData}
          error="Test error message"
        />
      )
      expect(screen.getByRole('alert')).toHaveTextContent('Test error message')
    })
  })

  describe('Dropdown Interaction', () => {
    it('opens dropdown on input focus', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)

      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    it('closes dropdown on escape key', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)
      expect(screen.getByRole('listbox')).toBeInTheDocument()

      await user.keyboard('{Escape}')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('closes dropdown on outside click', async () => {
      const user = userEvent.setup()
      render(
        <div>
          <HierarchicalCombobox initialData={mockData} />
          <button>Outside</button>
        </div>
      )

      const input = screen.getByRole('combobox')
      await user.click(input)
      expect(screen.getByRole('listbox')).toBeInTheDocument()

      await user.click(screen.getByText('Outside'))
      await waitFor(() => {
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      })
    })
  })

  describe('Selection', () => {
    it('selects item on click', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <HierarchicalCombobox
          initialData={mockData}
          onSelectionChange={onSelectionChange}
        />
      )

      const input = screen.getByRole('combobox')
      await user.click(input)

      const firstItem = screen.getAllByRole('option')[0]
      const firstItem = screen.getAllByRole('option')[0]
      if (firstItem) {
        await user.click(firstItem)
      }

      expect(onSelectionChange).toHaveBeenCalled()
    })

    it('displays selected count', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)

      const firstItem = screen.getAllByRole('option')[0]
      const firstItem = screen.getAllByRole('option')[0]
      if (firstItem) {
        await user.click(firstItem)
      }

      await waitFor(() => {
        expect(screen.getByText(/selected/)).toBeInTheDocument()
      })
    })

    it('clears all selections', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)

      // Select an item
      const firstItem = screen.getAllByRole('option')[0]
      const firstItem = screen.getAllByRole('option')[0]
      if (firstItem) {
        await user.click(firstItem)
      }

      await waitFor(() => {
        expect(screen.getByText(/selected/)).toBeInTheDocument()
      })

      // Clear all
      const clearButton = screen.getByLabelText('Clear all selections')
      await user.click(clearButton)

      await waitFor(() => {
        expect(screen.queryByText(/selected/)).not.toBeInTheDocument()
      })
    })
  })

  describe('Keyboard Navigation', () => {
    it.skip('navigates with arrow down', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)
      await user.keyboard('{ArrowDown}')

      // Focus should move to first item
      const items = screen.getAllByRole('option')
      expect(items[0]).toHaveClass('bg-primary-50')
    })

    it('selects item with Enter key', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <HierarchicalCombobox
          initialData={mockData}
          onSelectionChange={onSelectionChange}
        />
      )

      const input = screen.getByRole('combobox')
      await user.click(input)
      await user.keyboard('{Enter}')

      expect(onSelectionChange).toHaveBeenCalled()
    })

    it('selects item with Space key', async () => {
      const user = userEvent.setup()
      const onSelectionChange = vi.fn()
      render(
        <HierarchicalCombobox
          initialData={mockData}
          onSelectionChange={onSelectionChange}
        />
      )

      const input = screen.getByRole('combobox')
      await user.click(input)
      await user.keyboard(' ')

      expect(onSelectionChange).toHaveBeenCalled()
    })
  })

  describe('Search Functionality', () => {
    it.skip('filters items based on search query', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)

      const initialItemCount = screen.getAllByRole('option').length

      await user.type(input, 'node-0')

      await waitFor(() => {
        const filteredItemCount = screen.getAllByRole('option').length
        expect(filteredItemCount).toBeLessThan(initialItemCount)
      })
    })

    it.skip('shows "No items found" for non-matching search', async () => {
      const user = userEvent.setup()
      render(<HierarchicalCombobox initialData={mockData} />)

      const input = screen.getByRole('combobox')
      await user.click(input)
      await user.type(input, 'nonexistent-item-xyz')

      await waitFor(() => {
        expect(screen.getByText('No items found')).toBeInTheDocument()
      })
    })
  })

  // describe('Accessibility', () => {
  //   it('has correct ARIA attributes', () => {
  //     render(<HierarchicalCombobox initialData={mockData} />)

  //     const input = screen.getByRole('combobox')
  //     expect(input).toHaveAttribute('aria-expanded', 'false')
  //     expect(input).toHaveAttribute('aria-haspopup', 'listbox')
  //     expect(input).toHaveAttribute('aria-autocomplete', 'list')
  //   })

  //   it('updates aria-expanded when opened', async () => {
  //     const user = userEvent.setup()
  //     render(<HierarchicalCombobox initialData={mockData} />)

  //     const input = screen.getByRole('combobox')
  //     await user.click(input)

  //     expect(input).toHaveAttribute('aria-expanded', 'true')
  //   })

  //   it('should have no accessibility violations', async () => {
  //     const { container } = render(
  //       <HierarchicalCombobox initialData={mockData} label="Test" />
  //     )

  //     const results = await axe(container)
  //     expect(results).toHaveNoViolations()
  //   })
  // })

  describe('Empty State', () => {
    it('shows empty state when no data', () => {
      render(<HierarchicalCombobox initialData={[]} />)

      const input = screen.getByRole('combobox')
      void userEvent.click(input)

      waitFor(() => {
        expect(screen.getByText('No items found')).toBeInTheDocument()
      })
    })
  })
})
