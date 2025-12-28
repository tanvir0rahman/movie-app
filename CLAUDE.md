# CLAUDE.md - Development Guidelines

This file contains best practices and guidelines for AI-assisted development on this project.

---

## 🧪 Testing

### Write Tests for Each Step
- Write unit tests for new utility functions and hooks
- Test React components with React Testing Library
- Verify localStorage operations work correctly
- Test edge cases (empty states, error states, boundary conditions)

### Test Before Moving On
- Each implementation phase should be testable in isolation
- Manual testing: verify UI changes in the browser
- Automated testing: run `npm test` before committing

### What to Test
- **Context providers**: State updates, persistence, edge cases
- **Components**: Rendering, user interactions, conditional logic
- **Utilities**: Input/output correctness, error handling

---

## 📝 Git Commits

### Write Descriptive Commits
Follow conventional commit format:

```
<type>(<scope>): <description>

[optional body]
```

### Commit Types
| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code refactoring (no feature change) |
| `style` | Formatting, missing semicolons, etc. |
| `test` | Adding or updating tests |
| `docs` | Documentation changes |
| `chore` | Maintenance tasks |

### Examples
```bash
feat(watchlist): add context provider with localStorage persistence
feat(watchlist): create WatchlistButton component
feat(watchlist): add watchlist page with empty state
fix(watchlist): handle corrupted localStorage data gracefully
test(watchlist): add unit tests for context provider
```

### Commit Often
- One logical change per commit
- Commit after each working phase
- Keep commits atomic and reversible

---

## 🏗️ Code Patterns

### Follow Existing Patterns
Before writing new code, study the existing codebase:

| Pattern | Location | Example |
|---------|----------|---------|
| Context providers | `src/context/` | `themeContext.tsx`, `globalContext.tsx` |
| Common components | `src/common/` | `MovieCard/`, `Header/` |
| Page components | `src/pages/` | `Home/`, `Catalog/` |
| Utility functions | `src/utils/` | `helper.ts` |
| Type definitions | `src/types.d.ts` | `IMovie`, `INavLink` |
| Constants | `src/constants/` | `navLinks`, `sections` |

### Component Structure
```typescript
// 1. Imports (external libraries first, then internal)
import { useState } from "react";
import { SomeIcon } from "react-icons/ai";

import { SomeComponent } from "@/common";
import { useCustomHook } from "@/context/someContext";
import { cn } from "@/utils/helper";

// 2. Interfaces/Types
interface Props {
  title: string;
  onClick: () => void;
}

// 3. Component
const MyComponent = ({ title, onClick }: Props) => {
  // hooks first
  const [state, setState] = useState(false);
  
  // handlers
  const handleClick = () => {
    onClick();
  };

  // render
  return (
    <div className={cn("base-class", state && "conditional-class")}>
      {title}
    </div>
  );
};

export default MyComponent;
```

### Naming Conventions
- **Components**: PascalCase (`WatchlistButton`)
- **Files**: Component folders with `index.tsx` (`WatchlistButton/index.tsx`)
- **Hooks**: camelCase with `use` prefix (`useWatchlist`)
- **Utilities**: camelCase (`getWatchlist`, `saveWatchlist`)
- **Constants**: camelCase for arrays/objects (`navLinks`), UPPER_SNAKE for primitives (`API_KEY`)

---

## ✨ Code Quality

### TypeScript
- Define interfaces for all props and state
- Avoid `any` type - use proper typing
- Export types from `src/types.d.ts` for shared types

### Styling
- Use Tailwind CSS classes
- Use `cn()` utility for conditional classes
- Follow existing responsive breakpoints (`xs:`, `sm:`, `md:`, `lg:`)
- Reuse style constants from `src/styles/`

### Performance
- Use `useCallback` for functions passed as props
- Use `useMemo` for expensive computations
- Lazy load pages with `React.lazy()`
- Use `useEffect` cleanup to prevent memory leaks

### Accessibility
- Add `aria-label` for icon-only buttons
- Use semantic HTML (`nav`, `main`, `section`, `button`)
- Ensure keyboard navigation works
- Maintain color contrast ratios

---

## 📁 File Organization

### Adding New Features
1. **Types**: Add interfaces to `src/types.d.ts`
2. **Utils**: Add helpers to `src/utils/helper.ts`
3. **Context**: Create provider in `src/context/`
4. **Components**: Add to `src/common/` with folder structure
5. **Pages**: Create in `src/pages/` with folder structure
6. **Routes**: Register in `src/App.tsx`
7. **Navigation**: Add links to `src/constants/index.ts`

### Folder Structure for Components
```
src/common/MyComponent/
├── index.tsx          # Main component
├── SubComponent.tsx   # Child components (if needed)
└── styles.ts          # Component-specific styles (if needed)
```

---

## 🔄 Development Workflow

### Before Starting
1. Understand the requirement fully
2. Check existing patterns in the codebase
3. Plan the implementation in phases
4. Identify what can be tested at each phase

### During Development
1. Implement one phase at a time
2. Test the phase before moving on
3. Commit with descriptive messages
4. Check for linter errors (`npm run lint`)

### Before Submitting
1. Run all tests (`npm test`)
2. Check for TypeScript errors (`npm run build`)
3. Test in browser (both light and dark themes)
4. Test on mobile viewport
5. Review your own code for clarity

---

## 🚫 Avoid

- Adding unnecessary dependencies
- Over-engineering simple features
- Ignoring TypeScript errors
- Skipping tests for "simple" changes
- Large commits with multiple unrelated changes
- Hardcoding values that should be constants
- Duplicating code instead of creating reusable components

