# Pokémon Explorer

A modern, responsive web application for exploring Pokémon data with search, filtering, and detailed viewing capabilities.

## 🌟 Features

- **Pokémon Gallery**: Browse Pokémon with responsive card layouts
- **Advanced Search**: Search Pokémon by name with real-time results
- **Type Filtering**: Filter Pokémon by type and generation
- **Detailed Views**: Individual Pokémon pages with comprehensive stats and information
- **Dark/Light Theme**: Toggle between light and dark themes with persistence
- **Responsive Design**: Mobile-first design that works across all devices
- **Type System**: Authentic Pokémon type colors and badges

## 🚀 Tech Stack

### Frontend Framework
- **SvelteKit** - Modern full-stack framework with TypeScript support
- **Svelte 5** - Latest version with enhanced reactivity and performance

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library built on Tailwind CSS
- **Lucide Svelte** - Beautiful icon library
- **Custom Pokémon Theme** - Authentic type colors and theming

### Development Tools
- **TypeScript** - Type safety and enhanced developer experience
- **Vite** - Fast build tool and development server
- **ESLint + Prettier** - Code linting and formatting
- **PostCSS + Autoprefixer** - CSS processing

### API Integration
- **Axios** - HTTP client for API requests
- **Custom Pokémon API** - `https://api.ouismaisbon.com/api/v1`

## 📁 Project Structure

```
pokemon-explorer/
├── src/
│   ├── routes/
│   │   ├── +layout.svelte          # Main layout with navigation and theme toggle
│   │   ├── +page.svelte             # Homepage with search and Pokémon grid
│   │   └── pokemon/[id]/+page.svelte # Individual Pokémon detail pages
│   ├── lib/
│   │   └── components/
│   │       ├── PokemonCard.svelte   # Reusable Pokémon card component
│   │       └── TypeBadge.svelte     # Type badge with official colors
│   └── app.css                      # Global styles and Tailwind imports
├── static/                          # Static assets
├── tailwind.config.js               # Tailwind configuration with custom colors
├── svelte.config.js                 # SvelteKit configuration
├── vite.config.ts                   # Vite build configuration
└── package.json                     # Dependencies and scripts
```

## 🎨 Architecture

### Component Architecture
The application follows a modular component architecture:

- **PokemonCard.svelte**: Displays Pokémon in grid format with basic stats preview
- **TypeBadge.svelte**: Renders Pokémon type badges with official color schemes
- **Layout System**: Consistent navigation and theming across all pages

### API Integration
- **GET /pokemon** - List Pokémon with optional filters (type, generation, limit)
- **GET /pokemon/{id}** - Get individual Pokémon details
- **GET /search?q={query}** - Search Pokémon by name

### Theming System
- **pokemon** (light theme) - Primary blue (#3B82F6), secondary amber (#F59E0B)
- **dark** - Adapted dark color scheme
- Theme switching with localStorage persistence

### Type Color System
Custom Pokémon type colors implemented in Tailwind configuration:
- Fire: #F08030 | Water: #6890F0 | Electric: #F8D030 | Grass: #78C850
- All 18 official Pokémon types included for authenticity

## 🛠️ Development

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd pokemon-explorer

# Install dependencies
npm install
```

### Development Commands

```bash
# Start development server (runs on http://0.0.0.0:5174)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run check              # One-time check
npm run check:watch        # Continuous checking

# Code quality
npm run lint               # ESLint + Prettier check
npm run format             # Auto-format code
```

### Development Features
- **Hot Module Replacement**: Instant updates during development
- **TypeScript Integration**: Full type safety with SvelteKit
- **Error Handling**: Graceful fallbacks for missing sprites and API errors
- **Performance Optimized**: Lazy loading and efficient rendering

## 🎯 Key Implementation Highlights

- **Responsive Grid Layouts**: Mobile-first design with adaptive card layouts
- **Error Resilience**: Fallback placeholder images for missing sprites
- **State Management**: Svelte stores for theme persistence
- **Type Safety**: Full TypeScript integration throughout
- **Performance**: Optimized builds with Vite and SvelteKit
- **Accessibility**: Semantic HTML and proper ARIA attributes

## 🌐 API Reference

The application consumes a custom Pokémon API:

**Base URL**: `https://api.ouismaisbon.com/api/v1`

**Endpoints**:
- `GET /pokemon` - Retrieve Pokémon list with optional filters
- `GET /pokemon/{id}` - Get detailed Pokémon information
- `GET /search?q={query}` - Search for Pokémon by name

## 📱 Browser Support

- Modern browsers with ES2020+ support
- Mobile responsive design
- Progressive enhancement approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run check`
5. Submit a pull request
