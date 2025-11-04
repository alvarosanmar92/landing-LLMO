# Landing Page LLMO

A modern landing page built with Next.js, TypeScript, and Tailwind CSS, based on the Figma design for "Estrategia de visibilidad digital".

## Features

- 🎨 Modern, responsive design matching the Figma specification
- ⚡ Built with Next.js 14 (App Router)
- 💎 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive components
- ♿ Accessible components with proper semantic HTML

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles
├── components/
│   ├── Header.tsx      # Header component with navigation
│   ├── Footer.tsx      # Footer component
│   ├── Tag.tsx         # Tag component
│   ├── Accordion.tsx   # Accordion component (interactive)
│   └── CasesCard.tsx   # Case study card component
├── tailwind.config.ts  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies
```

## Customization

### Colors

Colors are defined in `tailwind.config.ts`. Update the color values to match your brand:

```typescript
colors: {
  'bg-white-default': '#fefbf1',
  'bg-black-default': '#1e1e1e',
  'text-main-default': '#1e1e1e',
  // ... more colors
}
```

### Fonts

The project uses custom fonts (Uxum for headings, Suisse Intl for body). You'll need to:

1. Add the font files to your project
2. Update the `@font-face` declarations in `app/globals.css`
3. Or use web fonts and update the font-family in `tailwind.config.ts`

### Images

Currently, images reference localhost URLs from Figma. Replace these with:

- Next.js Image components for optimization
- Your own image assets in the `public` folder
- Or external image URLs

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Then start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Components

### Accordion

Interactive accordion component with expand/collapse functionality. Supports controlled and uncontrolled modes.

### Tag

Versatile tag component with multiple themes (Fill/Outline) and color variants.

### CasesCard

Card component for displaying case studies with image, tags, and optional buttons.

## Notes

- The design uses custom fonts (Uxum and Suisse Intl). Make sure to add these fonts or replace them with alternatives.
- Images are currently using placeholder URLs from Figma. Replace them with actual assets.
- All text content matches the Figma design and is in Spanish.

## License

This project is private and proprietary.
