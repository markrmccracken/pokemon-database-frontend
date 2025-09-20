# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (runs on http://0.0.0.0:5174)
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`
- **Type checking**: `npm run check` (one-time) or `npm run check:watch` (continuous)
- **Linting and formatting**: `npm run lint` (checks ESLint + Prettier)
- **Auto-format code**: `npm run format`

## Architecture Overview

This is a SvelteKit-based Pokémon explorer application that connects to a custom Pokémon API. The application features:

- **Framework**: SvelteKit with TypeScript
- **Styling**: Tailwind CSS + DaisyUI with custom Pokémon-themed components
- **Icons**: Lucide Svelte icon library
- **API**: Custom Pokémon API at `https://api.ouismaisbon.com/api/v1`

### Key API Endpoints
- `GET /pokemon` - List Pokémon with optional filters (type, generation, limit)
- `GET /pokemon/{id}` - Get individual Pokémon details
- `GET /search?q={query}` - Search Pokémon by name

### Component Architecture

**Core Components:**
- `PokemonCard.svelte` - Displays Pokémon in grid format with basic stats preview
- `TypeBadge.svelte` - Renders Pokémon type badges with official color schemes

**Key Routes:**
- `/` - Homepage with search/filter functionality and Pokémon grid
- `/pokemon/[id]` - Individual Pokémon detail page with full stats and info

### Theming System

The app uses DaisyUI with two custom themes:
- **pokemon** (light) - Primary blue (#3B82F6), secondary amber (#F59E0B)
- **dark** - Adapted dark color scheme
- Theme switching implemented in layout with localStorage persistence

### Pokémon Type Colors

Custom color system for Pokémon types defined in `tailwind.config.js`:
- Fire: #F08030, Water: #6890F0, Electric: #F8D030, Grass: #78C850
- All 18 official Pokémon type colors included for consistency

## File Structure

```
src/
├── routes/
│   ├── +layout.svelte          # Main layout with nav and theme toggle
│   ├── +page.svelte             # Homepage with search and Pokémon grid
│   └── pokemon/[id]/+page.svelte # Individual Pokémon details
├── lib/
│   └── components/
│       ├── PokemonCard.svelte   # Reusable Pokémon card component
│       └── TypeBadge.svelte     # Type badge with official colors
└── app.css                      # Global styles and Tailwind imports
```

## Important Implementation Notes

- **Error Handling**: Sprite URLs have fallback to placeholder images
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **State Management**: Uses Svelte stores for theme persistence
- **Type Safety**: Full TypeScript integration with SvelteKit
- **Performance**: Uses Vite for fast development and optimized builds

## Development Tips

- The dev server is configured to run on `0.0.0.0:5174` for network access
- All Pokémon type colors should use the predefined color system for consistency
- Components follow DaisyUI class patterns for styling consistency
- Icons should use Lucide Svelte for consistent design language