# Ink Orbit Hero - Next.js Project

A standalone React component featuring a generative 3D ink sculpture hero with animated typography, demo dialog, and interactive 3D canvas.

## Features

- **Generative 3D Ink Sculpture** - Interactive canvas with drag-to-rotate, click-to-regenerate, and keyboard controls
- **Animated Typography** - Banded headline with cycling serif phrases using blur transitions
- **Demo Dialog** - Live workflow visualization with animated steps
- **Dark/Light Theme** - Automatic theme detection with manual override
- **Responsive Design** - Works on desktop and mobile
- **Accessibility** - Reduced motion support, keyboard navigation, ARIA labels
- **Zero External Assets** - Pure React/Canvas, no images or fonts required

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
ink-orbit-app/
├── src/
│   ├── app/
│   │   ├── globals.css       # Tailwind imports
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Demo page
│   └── components/
│       └── ui/
│           └── ink-orbit-hero.tsx  # Main component
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Component Usage

```tsx
import InkOrbitHero from "@/components/ui/ink-orbit-hero"

export default function MyPage() {
  return (
    <InkOrbitHero
      theme="dark"                    // "light" | "dark" | "auto"
      titleTop="Build Faster With"    // Top headline text
      titleAccent={[                  // Cycling accent phrases
        "Intelligent Automation",
        "Adaptive Workflows", 
        "Autonomous Agents"
      ]}
      description="Your description here"
      primaryCta="Start Free Trial"
      onPrimary={() => console.log("Primary clicked")}
      secondaryCta="Watch Demo"
      onSecondary={() => console.log("Secondary clicked")}
      demoSteps={[                    // Demo dialog steps
        { label: "Step 1", detail: "Description" },
        { label: "Step 2", detail: "Description" }
      ]}
      proof={                         // Social proof (null to hide)
        { before: "Loved by", value: "12,400+", after: "teams" }
      }
      sculptureSeed={7}               // Initial sculpture seed
      onReforge={(seed) => console.log("New seed:", seed)}
      sculptureLabel="FORGE · 3D"
      sculptureHint="Drag to rotate · Click to reforge"
      minHeight="min(620px, 100svh)"
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `"light" \| "dark" \| "auto"` | `"auto"` | Color theme |
| `titleTop` | `string` | `"Build Faster With"` | Top headline text |
| `titleAccent` | `string[]` | `["Intelligent Automation", "Adaptive Workflows", "Autonomous Agents"]` | Cycling accent phrases |
| `description` | `string` | (default description) | Lede text |
| `primaryCta` | `string` | `"Start Free Trial"` | Primary button text |
| `onPrimary` | `() => void` | - | Primary button callback |
| `secondaryCta` | `string` | `"Watch Demo"` | Secondary button text |
| `onSecondary` | `() => void` | - | Secondary button callback |
| `demoSteps` | `InkDemoStep[]` | (default steps) | Demo dialog steps |
| `proof` | `{before, value, after} \| null` | `{before: "Loved by", value: "12,400+", after: "teams"}` | Social proof |
| `sculptureSeed` | `number` | `7` | Initial sculpture seed |
| `onReforge` | `(seed: number) => void` | - | Called when sculpture regenerates |
| `sculptureLabel` | `string` | `"FORGE · 3D"` | HUD label |
| `sculptureHint` | `string` | `"Drag to rotate · Click to reforge"` | HUD hint |
| `minHeight` | `string` | `"min(620px, 100svh)"` | Minimum hero height |
| `className` | `string` | `""` | Additional CSS classes |
| `style` | `React.CSSProperties` | - | Inline styles |

## Sculpture Controls

- **Drag** - Rotate the sculpture
- **Click** - Reforge (generate new shape)
- **Arrow Keys** - Rotate programmatically
- **Enter/Space** - Reforge
- **Hover** - Subtle parallax tilt

## Requirements

- Node.js 18+
- React 18+
- Next.js 14+ (or any React framework with CSS-in-JS support)
- Tailwind CSS 3.4+

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT