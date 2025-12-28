# Watchlist Feature Specification

## Overview

Add a watchlist feature that allows users to save their favorite movies and TV shows for later viewing. The watchlist persists across browser sessions and is accessible from anywhere in the app.

---

## 1. Product Requirements

### 1.1 Core Features

| Feature | Description | Priority |
|---------|-------------|----------|
| Add to Watchlist | Users can add any movie/TV show to their watchlist | P0 |
| Remove from Watchlist | Users can remove items from their watchlist | P0 |
| View Watchlist | Dedicated page to see all saved items | P0 |
| Watchlist Indicator | Visual indicator showing if an item is already saved | P0 |
| Persistence | Watchlist survives page refresh and browser close | P0 |
| Empty State | Friendly message when watchlist is empty | P1 |
| Item Count | Show total number of items in watchlist (header badge) | P1 |

### 1.2 User Stories

1. **As a user**, I want to click a button on any movie/show card to add it to my watchlist, so I can save it for later.

2. **As a user**, I want to see a visual indicator (filled icon) when a movie/show is already in my watchlist, so I know what I've saved.

3. **As a user**, I want to access my watchlist from the navigation menu, so I can quickly see all my saved content.

4. **As a user**, I want to remove items from my watchlist, so I can manage my saved content.

5. **As a user**, I want my watchlist to persist after I close the browser, so I don't lose my saved items.

### 1.3 Acceptance Criteria

#### Add to Watchlist
- [ ] Clicking the "Add" button saves the item immediately
- [ ] Button state changes to "Added" (or shows filled icon)
- [ ] Works on movie cards in all views (home, catalog, detail page)
- [ ] Stores: `id`, `title/name`, `poster_path`, `category` (movie/tv)

#### Remove from Watchlist
- [ ] Clicking on a saved item's button removes it
- [ ] Button state reverts to "Add" state
- [ ] Item disappears from watchlist page

#### Watchlist Page
- [ ] Accessible via `/watchlist` route
- [ ] Displays all saved items in a grid (same as catalog)
- [ ] Each item links to its detail page
- [ ] Shows empty state when no items saved

#### Persistence
- [ ] Data persists in localStorage
- [ ] Loads correctly on app startup
- [ ] Handles corrupted/invalid data gracefully

---

## 2. Design Approach

### 2.1 UI Components

```
┌─────────────────────────────────────────────────────────┐
│  HEADER                                    [♡ 3]        │  ← Watchlist icon with count
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  POSTER  │  │  POSTER  │  │  POSTER  │              │
│  │          │  │          │  │          │              │
│  │    [♡]   │  │    [♥]   │  │    [♡]   │              │  ← Heart icons on cards
│  ├──────────┤  ├──────────┤  ├──────────┤              │
│  │  Title   │  │  Title   │  │  Title   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                         │
└─────────────────────────────────────────────────────────┘

♡ = Not in watchlist (outline)
♥ = In watchlist (filled)
```

### 2.2 Component Structure

```
src/
├── context/
│   └── watchlistContext.tsx      # NEW: Watchlist state management
├── common/
│   ├── WatchlistButton/
│   │   └── index.tsx             # NEW: Reusable add/remove button
│   └── MovieCard/
│       └── index.tsx             # MODIFY: Add WatchlistButton
├── pages/
│   └── Watchlist/
│       └── index.tsx             # NEW: Watchlist page
└── constants/
    └── index.ts                  # MODIFY: Add watchlist nav link
```

### 2.3 State Shape

```typescript
interface WatchlistItem {
  id: number;
  title: string;          // movie.title or tv.name
  poster_path: string;
  category: 'movie' | 'tv';
  added_at: number;       // timestamp for sorting
}

interface WatchlistState {
  items: WatchlistItem[];
}
```

### 2.4 User Interactions

| Action | Trigger | Result |
|--------|---------|--------|
| Add item | Click empty heart (♡) | Heart fills (♥), item saved to localStorage |
| Remove item | Click filled heart (♥) | Heart empties (♡), item removed from localStorage |
| View watchlist | Click header icon or nav link | Navigate to `/watchlist` |
| Open detail | Click card on watchlist page | Navigate to `/:category/:id` |

### 2.5 Implementation Phases

#### Phase 1: Context & Storage (Testable ✓)
1. Create `watchlistContext.tsx` with add/remove/check functions
2. Implement localStorage persistence
3. Test: Add/remove items via browser console

#### Phase 2: Watchlist Button (Testable ✓)
1. Create `WatchlistButton` component
2. Integrate into `MovieCard` component
3. Test: Click buttons on home page cards

#### Phase 3: Watchlist Page (Testable ✓)
1. Create `/watchlist` route and page
2. Add navigation link in header/sidebar
3. Test: Full flow - add items, view page, remove items

#### Phase 4: Polish (Testable ✓)
1. Add header badge with item count
2. Add empty state UI
3. Add animations (optional)
4. Test: Edge cases and UI polish

---

## 3. Recommended Tech Stack

### 3.1 State Management

| Option | Recommendation | Reason |
|--------|----------------|--------|
| **React Context** | ✅ Recommended | Simple, already used in app, no new dependencies |
| Redux | ❌ Overkill | App already uses RTK Query for API, but Redux for local state adds complexity |
| Zustand | ❌ Not needed | Would require new dependency |

### 3.2 Persistence

| Option | Recommendation | Reason |
|--------|----------------|--------|
| **localStorage** | ✅ Recommended | Simple, no backend needed, works offline |
| IndexedDB | ❌ Overkill | Only needed for large datasets |
| Backend API | ❌ Out of scope | Would require auth, database, etc. |

### 3.3 Implementation Details

```typescript
// Storage key
const WATCHLIST_KEY = 'tmovies_watchlist';

// Helper functions (add to utils/helper.ts)
export const getWatchlist = (): WatchlistItem[] => {
  try {
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveWatchlist = (items: WatchlistItem[]): void => {
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(items));
};
```

### 3.4 Icons

Use existing `react-icons` library:
- Empty heart: `AiOutlineHeart` from `react-icons/ai`
- Filled heart: `AiFillHeart` from `react-icons/ai`

### 3.5 Styling

Use existing Tailwind CSS classes - no new styling dependencies needed.

---

## 4. File Changes Summary

| File | Change Type | Description |
|------|-------------|-------------|
| `src/context/watchlistContext.tsx` | Create | Watchlist state & logic |
| `src/common/WatchlistButton/index.tsx` | Create | Heart button component |
| `src/common/index.ts` | Modify | Export WatchlistButton |
| `src/common/MovieCard/index.tsx` | Modify | Add WatchlistButton |
| `src/pages/Watchlist/index.tsx` | Create | Watchlist page |
| `src/constants/index.ts` | Modify | Add nav link |
| `src/App.tsx` | Modify | Add route |
| `src/main.tsx` | Modify | Add WatchlistProvider |
| `src/utils/helper.ts` | Modify | Add storage helpers |

---

## 5. Testing Checklist

### Phase 1: Context
- [ ] `getWatchlist()` returns empty array initially
- [ ] `addToWatchlist()` adds item and persists
- [ ] `removeFromWatchlist()` removes item and persists
- [ ] `isInWatchlist()` returns correct boolean
- [ ] Data survives page refresh

### Phase 2: Button
- [ ] Button shows outline heart when not in watchlist
- [ ] Button shows filled heart when in watchlist
- [ ] Clicking toggles state correctly
- [ ] Button works on all card instances

### Phase 3: Page
- [ ] Route `/watchlist` loads correctly
- [ ] All saved items display
- [ ] Clicking item navigates to detail
- [ ] Empty state shows when no items
- [ ] Removing last item shows empty state

### Phase 4: Polish
- [ ] Header shows correct count
- [ ] Count updates in real-time
- [ ] Animations feel smooth
- [ ] Works on mobile viewport

---

## 6. Future Enhancements (Out of Scope)

- User accounts & cloud sync
- Multiple watchlists (e.g., "Want to Watch", "Watched")
- Sorting/filtering options
- Share watchlist feature
- Import/export functionality

