# Quick Reference Card

## 🚀 Essential Commands

```bash
# Install dependencies
npm install

# Development server
npm run dev                    # http://localhost:5173

# Storybook
npm run storybook             # http://localhost:6006
npm run build-storybook       # Build for production

# Testing
npm test                      # Run tests
npm test -- --watch          # Watch mode
npm test -- --coverage       # With coverage

# Quality checks
npm run lint                  # ESLint
npm run build                # Production build

# Deployment
npx chromatic --project-token=TOKEN   # Deploy to Chromatic
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Focus combobox |
| `↓` | Next item |
| `↑` | Previous item |
| `→` | Expand / Move to child |
| `←` | Collapse / Move to parent |
| `Enter` / `Space` | Toggle selection |
| `Home` | First item |
| `End` | Last item |
| `Esc` | Close dropdown |
| `*` | Expand all siblings |

---

## 📦 Component Props

```typescript
<HierarchicalCombobox
  initialData={TreeNode[]}           // Static data
  loader={TreeLoader}                // OR async loader
  onSelectionChange={(ids) => {}}    // Selection callback
  label="Label"                      // Combobox label
  placeholder="Search..."            // Input placeholder
  showAncestryInTags={true}          // Show full path in tags
  listHeight={300}                   // Dropdown height (px)
  itemHeight={40}                    // Item height (px)
  disabled={false}                   // Disabled state
  error="Error message"              // Error text
/>
```

---

## 🏗️ File Structure

```
src/
├── components/        # UI components
├── hooks/            # React hooks
├── types/            # TypeScript types
├── utils/            # Helper functions
└── test/             # Test setup
```

---

## ✅ Pre-Submission Checklist

- [ ] All tests pass (`npm test`)
- [ ] No lint errors (`npm run lint`)
- [ ] Storybook builds (`npm run build-storybook`)
- [ ] GitHub repo is public
- [ ] README is updated with your info
- [ ] Chromatic link works
- [ ] Code is committed and pushed

---

## 🔗 Key URLs

**GitHub Template:**
```
https://github.com/YOUR_USERNAME/hierarchical-combobox
```

**Chromatic Storybook:**
```
https://YOUR_ID.chromatic.com
```

---

## 📧 Submission Email Template

```
Subject: Internship Assignment Submission - [Your Name]

GitHub: https://github.com/YOUR_USERNAME/hierarchical-combobox
Storybook: https://YOUR_ID.chromatic.com

Built with: React 18, TypeScript, Tailwind CSS, Storybook
Features: Async loading, virtualization, full a11y
Status: All requirements met ✅

[Your Name]
```

---

## 🐛 Common Fixes

**Install fails:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
npx tsc --noEmit
```

**Storybook won't start:**
```bash
rm -rf node_modules/.cache
npm run storybook
```

**Tests fail:**
```bash
npm test -- --watch
```

---

## 📊 Assignment Requirements

✅ **Mandatory:**
- React 18+ ✓
- TypeScript strict mode ✓
- Tailwind CSS ✓
- Storybook + Chromatic ✓

✅ **Features:**
- Async loading ✓
- Virtualization ✓
- Multi-select ✓
- Keyboard nav ✓
- Accessibility ✓

❌ **Forbidden:**
- Component libraries
- Virtualization libraries
- Any pre-built UI kits

---

## ⏱️ Timeline

**Deadline:** February 14, 2026

**Estimated effort:**
- Setup: 15 min
- Testing: 20 min
- Git + Deploy: 25 min
- Final checks: 10 min
**Total: ~70 min**

---

## 💡 Pro Tips

1. Read error messages carefully
2. Commit frequently
3. Test in Storybook first
4. Check accessibility tab
5. Use keyboard to test
6. Verify in incognito mode
7. Submit early, not last minute

---

**Good luck! 🚀**
