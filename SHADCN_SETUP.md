# shadcn/ui Integration

This document describes the shadcn/ui integration completed for the Camera Coms Dashboard.

## What Was Done

### 1. Tailwind CSS v4 Setup
- Installed `tailwindcss`, `postcss`, and `autoprefixer`
- Created [tailwind.config.ts](web/tailwind.config.ts) with shadcn color system
- Created [postcss.config.js](web/postcss.config.js)
- Updated [src/index.css](web/src/index.css) with Tailwind directives and CSS variables

### 2. TypeScript Path Aliases
- Updated [tsconfig.app.json](web/tsconfig.app.json) with `@/*` path mapping
- Updated [vite.config.ts](web/vite.config.ts) to resolve `@` alias
- Allows imports like `@/components/ui/card` instead of `../../components/ui/card`

### 3. shadcn/ui Dependencies
Installed:
- `class-variance-authority` - For component variants
- `clsx` - For conditional className merging
- `tailwind-merge` - For Tailwind class deduplication
- `lucide-react` - Icon library

### 4. Utility Functions
- Created [src/lib/utils.ts](web/src/lib/utils.ts) with `cn()` helper for className merging

### 5. Component Configuration
- Created [components.json](web/components.json) with shadcn configuration

### 6. shadcn Components Added

#### Card Component ([src/components/ui/card.tsx](web/src/components/ui/card.tsx))
- `Card` - Container with shadow and border
- `CardHeader` - Header section with padding
- `CardTitle` - Title styling
- `CardDescription` - Muted description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

#### Badge Component ([src/components/ui/badge.tsx](web/src/components/ui/badge.tsx))
Variants:
- `default` - Primary badge style
- `secondary` - Secondary/muted style
- `destructive` - Red/error style
- `outline` - Outlined style

### 7. Refactored App.tsx

The main dashboard was completely redesigned with shadcn/ui:

**Features:**
- Clean, modern UI with shadcn components
- Radio icon throughout for branding
- Card-based message display
- Badge components for:
  - Device IDs (first 8 characters)
  - Message types
  - Urgent indicators with AlertCircle icon
- Improved loading state with animated icon
- Better error state with Card component
- Responsive design with Tailwind utilities
- Hover effects and smooth transitions
- Urgent messages:
  - Red border (`border-destructive`)
  - Red background tint (`bg-destructive/5`)
  - Pulse animation
  - Destructive badge variant
  - Red message text

**Removed:**
- Custom CSS from App.css (file deleted)
- Manual class-based styling

## Color System

The dashboard uses the shadcn color system with semantic tokens:

- `background` / `foreground` - Main background and text
- `card` / `card-foreground` - Card backgrounds
- `primary` / `primary-foreground` - Primary brand color
- `secondary` / `secondary-foreground` - Secondary elements
- `muted` / `muted-foreground` - Subdued text and backgrounds
- `destructive` / `destructive-foreground` - Error/urgent states
- `border` - Border colors
- `ring` - Focus ring colors

## Usage Examples

### Importing Components

```tsx
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
```

### Using Card

```tsx
<Card>
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardContent>
    <p>Content goes here</p>
  </CardContent>
</Card>
```

### Using Badge

```tsx
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Urgent</Badge>
<Badge variant="outline">Outline</Badge>
```

### Using cn() utility

```tsx
import { cn } from '@/lib/utils';

<div className={cn(
  'base-class',
  isUrgent && 'urgent-class',
  'other-class'
)} />
```

## Adding More Components

To add more shadcn components, use the shadcn CLI:

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add dialog
# etc.
```

Or manually create components following the pattern in [src/components/ui/](web/src/components/ui/).

## Benefits

✅ **Consistent Design** - All components follow the same design system
✅ **Type-Safe** - Full TypeScript support with proper types
✅ **Accessible** - Built with accessibility in mind
✅ **Customizable** - Easy to customize via Tailwind and CSS variables
✅ **Modern** - Uses latest React patterns (forwardRef, etc.)
✅ **Maintainable** - Clean, organized component structure
✅ **Responsive** - Mobile-first with Tailwind utilities

## File Structure

```
web/
├── components.json              # shadcn configuration
├── tailwind.config.ts           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── src/
│   ├── components/
│   │   └── ui/                  # shadcn components
│   │       ├── card.tsx
│   │       └── badge.tsx
│   ├── lib/
│   │   ├── utils.ts             # cn() utility
│   │   ├── supabase.ts          # Supabase client
│   │   └── database.types.ts    # Database types
│   ├── hooks/
│   │   └── useMessages.ts       # Messages hook
│   ├── App.tsx                  # Main app (uses shadcn)
│   └── index.css                # Global styles + Tailwind
```

## Next Steps

Consider adding these shadcn components for future features:

- `Button` - For actions (send test message, clear history, etc.)
- `Input` - For search/filter functionality
- `Select` - For filtering by device or message type
- `Dialog` - For modals (settings, message details, etc.)
- `Tabs` - For switching between views
- `Switch` - For dark mode toggle
- `Toast` - For notifications

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
