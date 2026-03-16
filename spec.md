# Poetry with Mudasir Sheikh

## Current State
New project with no existing features.

## Requested Changes (Diff)

### Add
- A poetry app branded "Poetry with Mudasir Sheikh"
- Homepage with a hero section featuring the poet's name and tagline
- Poetry collection: list of poems with title, category/genre tag, and full text
- Poem detail view: full poem display with beautiful typography
- Category/filter tabs to browse poems by genre (e.g., Love, Life, Nature, Spiritual)
- About section with a brief poet bio for Mudasir Sheikh
- Sample seed poems in Urdu/English style (romantic, philosophical)
- Search functionality to find poems by title or content
- Admin panel (behind authorization) to add/edit/delete poems

### Modify
- None

### Remove
- None

## Implementation Plan
1. Select `authorization` component for admin access
2. Generate Motoko backend with Poem data model (id, title, content, category, author, createdAt), CRUD operations, and query by category/search
3. Build frontend with:
   - Landing hero section
   - Poem listing with category filter tabs
   - Poem detail modal/view
   - Search bar
   - About section
   - Admin panel for poem management
