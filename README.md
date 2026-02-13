# Hierarchical Combobox

A fully accessible, virtualized tree-based multi-select component built with React, TypeScript, and Tailwind CSS.

## 🎯 Features

- ✅ **Async Tree Loading**: Lazy loading of child nodes with simulated API calls
- ✅ **Virtual Scrolling**: High-performance rendering of large datasets (1000+ items)
- ✅ **Full Keyboard Navigation**: Complete ARIA combobox keyboard contract
- ✅ **Multi-Select with Indeterminate States**: Parent-child selection cascading
- ✅ **Search with Ancestry Context**: Filter with preserved hierarchical paths
- ✅ **Screen Reader Support**: Comprehensive ARIA labels and live regions
- ✅ **Error Handling**: Retry mechanism for failed async loads
- ✅ **Zero Dependencies**: No component libraries, all built from scratch

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hierarchical-combobox

# Install dependencies
npm install

# Run development server
npm run dev

# Run Storybook
npm run storybook

# Build Storybook for deployment
npm run build-storybook

# Run tests
npm test

# Lint code
npm run lint
```

## 📁 Project Structure

```
hierarchical-combobox/
├── .storybook/              # Storybook configuration
│   ├── main.ts
│   └── preview.ts
├── src/
│   ├── components/          # React components
│   │   ├── Checkbox.tsx
│   │   ├── TreeNode.tsx
│   │   ├── VirtualTree.tsx
│   │   ├── SelectedTags.tsx
│   │   ├── HierarchicalCombobox.tsx
│   │   ├── HierarchicalCombobox.stories.tsx
│   │   └── HierarchicalCombobox.test.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useTreeState.ts
│   │   ├── useVirtualScroll.ts
│   │   └── useKeyboardNavigation.ts
│   ├── types/               # TypeScript type definitions
│   │   └── tree.ts
│   ├── utils/               # Utility functions
│   │   ├── treeUtils.ts
│   │   └── mockData.ts
│   ├── test/                # Test setup
│   │   └── setup.ts
│   ├── App.tsx              # Demo application
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── package.json
├── tsconfig.json            # TypeScript config (strict mode)
├── tailwind.config.js       # Tailwind CSS config
├── vite.config.ts           # Vite config
├── vitest.config.ts         # Vitest config
└── README.md
```

## 🎨 Component API

### HierarchicalCombobox

```typescript
interface HierarchicalComboboxProps {
  // Initial tree data (optional if using loader)
  initialData?: TreeNode[]
  
  // Async tree loader function
  loader?: TreeLoader
  
  // Callback when selection changes
  onSelectionChange?: (selectedIds: string[]) => void
  
  // Placeholder text for search input
  placeholder?: string
  
  // Label for the combobox
  label?: string
  
  // Show ancestry path in selected tags
  showAncestryInTags?: boolean
  
  // Height of the dropdown list (default: 300)
  listHeight?: number
  
  // Height of each list item (default: 40)
  itemHeight?: number
  
  // Disabled state
  disabled?: boolean
  
  // Error message
  error?: string
}
```

### TreeNode Type

```typescript
interface TreeNode {
  id: string
  label: string
  children?: TreeNode[]
  hasChildren?: boolean
  isLoading?: boolean
}
```

### TreeLoader Type

```typescript
type TreeLoader = (
  parentId: string | null,
  options?: TreeLoaderOptions
) => Promise<TreeNode[]>
```

## 💻 Usage Examples

### Basic Usage

```tsx
import { HierarchicalCombobox } from './components/HierarchicalCombobox'

const data = [
  {
    id: '1',
    label: 'Parent 1',
    children: [
      { id: '1-1', label: 'Child 1-1' },
      { id: '1-2', label: 'Child 1-2' },
    ],
  },
]

function App() {
  return (
    <HierarchicalCombobox
      initialData={data}
      label="Select Items"
      placeholder="Search..."
      onSelectionChange={(ids) => console.log(ids)}
    />
  )
}
```

### With Async Loading

```tsx
import { HierarchicalCombobox } from './components/HierarchicalCombobox'
import { createAsyncTreeLoader } from './utils/mockData'

const asyncLoader = createAsyncTreeLoader(4, 5)

function App() {
  return (
    <HierarchicalCombobox
      loader={asyncLoader}
      label="Async Tree"
      placeholder="Search..."
    />
  )
}
```

### Large Dataset

```tsx
import { HierarchicalCombobox } from './components/HierarchicalCombobox'
import { createLargeDataset } from './utils/mockData'

function App() {
  return (
    <HierarchicalCombobox
      initialData={createLargeDataset(1000)}
      label="Large Dataset"
      listHeight={400}
    />
  )
}
```

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `↓` / `↑` | Navigate through items |
| `→` | Expand node or move to first child |
| `←` | Collapse node or move to parent |
| `Enter` / `Space` | Toggle selection |
| `Home` | Jump to first item |
| `End` | Jump to last item |
| `Escape` | Close dropdown |
| `*` | Expand all siblings at current level |

## ♿ Accessibility

This component follows the ARIA combobox pattern and includes:

- ✅ Proper ARIA roles (`combobox`, `listbox`, `option`)
- ✅ ARIA states (`aria-expanded`, `aria-selected`, `aria-level`)
- ✅ Keyboard navigation support
- ✅ Screen reader announcements
- ✅ Focus management
- ✅ High contrast mode support

## 🧪 Testing

The project includes comprehensive tests:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Test Coverage

- ✅ Component rendering
- ✅ User interactions (click, keyboard)
- ✅ Selection logic
- ✅ Search functionality
- ✅ Accessibility (ARIA, keyboard, axe-core)
- ✅ Edge cases (empty state, errors, loading)

## 📚 Storybook

View all component variations and edge cases in Storybook:

```bash
npm run storybook
```

### Available Stories

1. **Basic** - Simple tree with static data
2. **Async Loading** - Lazy loading demonstration
3. **Large Dataset** - Performance test with 1000+ items
4. **With Ancestry Tags** - Shows full hierarchy in tags
5. **Error Handling** - Retry mechanism demo
6. **Disabled State** - Disabled component
7. **Empty State** - No data scenario
8. **Keyboard Navigation** - Keyboard shortcuts demo
9. **High Contrast Mode** - Accessibility test

## 🚢 Deployment

### Deploy Storybook to Chromatic

1. Sign up at [chromatic.com](https://www.chromatic.com/)
2. Get your project token
3. Update `package.json` with your token:

```bash
npm run chromatic -- --project-token=YOUR_TOKEN
```

### Deploy to Vercel

```bash
npm run build-storybook
# Upload storybook-static folder to Vercel
```

## 🏗️ Architecture Decisions

### Why Virtual Scrolling?

Traditional rendering of 1000+ items causes performance issues. Virtual scrolling only renders visible items, maintaining 60fps even with large datasets.

### Why Custom Implementation?

Per assignment requirements, all UI components and logic are built from scratch without third-party libraries. This demonstrates deep understanding of:

- Tree data structures
- React state management
- Accessibility patterns
- Performance optimization

### State Management

Uses React hooks (`useState`, `useCallback`, `useMemo`) instead of external libraries. Custom hooks encapsulate:

- `useTreeState` - Tree data and selection logic
- `useVirtualScroll` - Virtualization calculations
- `useKeyboardNavigation` - Keyboard contract implementation

## 📋 Strict Mode Compliance

TypeScript strict mode is enabled with all required flags:

```json
{
  "strict": true,
  "noImplicitAny": true,
  "strictNullChecks": true,
  "noUncheckedIndexedAccess": true
}
```

## 🎯 Assignment Compliance Checklist

### ✅ Mandatory Tech Stack
- [x] React 18+
- [x] TypeScript (strict mode)
- [x] Vite
- [x] Tailwind CSS
- [x] Storybook
- [x] ESLint + Prettier
- [x] Testing Library

### ✅ Features Implemented
- [x] Async tree loading
- [x] Virtualized rendering
- [x] Search with ancestry context
- [x] Multi-select with indeterminate states
- [x] Keyboard-first UX
- [x] Screen reader parity

### ✅ Quality Standards
- [x] No forbidden libraries
- [x] Accessibility compliant
- [x] Performance optimized
- [x] Comprehensive tests
- [x] Public Storybook
- [x] Clean, maintainable code

## 🤝 Contributing

This is an internship assessment project. Not accepting external contributions.

## 📄 License

MIT

## 👤 Author

Harshada Vitthal Bhujbal

## 📧 Contact

bhujbalharshada25@gmail.com

---

Built with ❤️ for Uzence Internship Assessment
