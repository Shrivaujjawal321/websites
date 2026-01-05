# Green Park Architects - Next.js Website

A modern, production-ready website for Green Park Architects built with Next.js 14, TypeScript, and Tailwind CSS.

## Design Specifications

- **Color Scheme**: Coral/Peach theme
  - Primary: #ff7f50 (coral)
  - Secondary: #ffcba4 (peach)
  - Dark: #2d1f1a
- **Typography**:
  - Headings: Raleway
  - Body: Nunito
- **Special Components**:
  - Canvas Reveal Effect (Hero section)
  - Animated Grid Pattern (Portfolio section)
  - Pulse Beams (Contact section)

## Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The static export will be generated in the `out` directory.

## Project Structure

- `/app` - Next.js 14 App Router pages
- `/components` - React components
  - `/ui` - UI components (Canvas Reveal, Dotted Surface, Pulse Beams)
- `/public` - Static assets
- `/lib` - Utility functions

## Business Information

- **Name**: Green Park Architects
- **Location**: Janakpuri, Delhi NCR
- **Experience**: 25+ years
- **Style**: Neo-Classical Architecture
- **Specializations**: Healthcare, Urban Planning, Hospitality, Residential Design
- **Contact**: +91-8731355518

## Technologies Used

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber
- Lucide React Icons
