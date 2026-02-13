import { HierarchicalCombobox } from './components/HierarchicalCombobox'
import { generateMockTree } from './utils/mockData'
import './index.css'

function App() {
  const handleSelectionChange = (selectedIds: string[]) => {
    console.log('Selected IDs:', selectedIds)
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Hierarchical Combobox Demo
        </h1>
        <p className="text-neutral-600 mb-8">
          A fully accessible, virtualized tree-based multi-select component
        </p>

        <HierarchicalCombobox
          initialData={generateMockTree(4, 4)}
          label="Select Items"
          placeholder="Search items..."
          onSelectionChange={handleSelectionChange}
          showAncestryInTags={true}
        />

        <div className="mt-8 p-4 bg-white rounded-lg border border-neutral-200">
          <h2 className="text-lg font-semibold mb-2">Keyboard Shortcuts</h2>
          <ul className="text-sm text-neutral-700 space-y-1">
            <li>
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">
                ↓ ↑
              </kbd>{' '}
              Navigate items
            </li>
            <li>
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">→</kbd>{' '}
              Expand node or move to child
            </li>
            <li>
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">←</kbd>{' '}
              Collapse node or move to parent
            </li>
            <li>
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">
                Enter
              </kbd>{' '}
              /{' '}
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">
                Space
              </kbd>{' '}
              Toggle selection
            </li>
            <li>
              <kbd className="px-2 py-1 bg-neutral-100 rounded text-xs">
                Esc
              </kbd>{' '}
              Close dropdown
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
