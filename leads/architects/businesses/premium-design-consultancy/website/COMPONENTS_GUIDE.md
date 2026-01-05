# UI Components Guide

This guide provides detailed information about the custom UI components implemented in the Premium Design Consultancy website.

## Canvas Reveal Effect

### Description
An interactive WebGL-based particle animation effect using Three.js and React Three Fiber. Creates a mesmerizing dot matrix pattern that reveals on hover.

### Location
`components/ui/canvas-reveal-effect.tsx`

### Props
```typescript
{
  animationSpeed?: number;      // 0.1 (slower) to 1.0 (faster), default: 0.4
  opacities?: number[];         // Array of 10 opacity values
  colors?: number[][];          // RGB color arrays, e.g., [[229, 43, 80]]
  containerClassName?: string;  // Additional CSS classes
  dotSize?: number;            // Size of dots, default: 3
  showGradient?: boolean;      // Show gradient overlay, default: true
}
```

### Usage Example
```tsx
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";

<CanvasRevealEffect
  animationSpeed={3}
  containerClassName="bg-amaranth"
  colors={[[229, 43, 80]]}
  dotSize={2}
/>
```

### Features
- WebGL shader-based rendering
- Responsive to container size
- Customizable colors and animation speed
- Optimized performance with frame limiting
- Smooth reveal animations

### Dependencies
- three.js
- @react-three/fiber

---

## Animated Tooltip

### Description
A sophisticated tooltip component with spring-based physics animations that display team member information on hover.

### Location
`components/ui/animated-tooltip.tsx`

### Props
```typescript
{
  items: Array<{
    id: number;
    name: string;
    designation: string;
    image: string;
  }>;
  className?: string;
}
```

### Usage Example
```tsx
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const teamMembers = [
  {
    id: 1,
    name: "Architect Lead",
    designation: "Principal Architect",
    image: "https://example.com/image.jpg",
  },
];

<AnimatedTooltip items={teamMembers} />
```

### Features
- Spring-based physics animations
- Smooth rotation and translation
- Mouse position tracking
- Responsive scaling
- Gradient accent lines
- Circular profile images

### Dependencies
- framer-motion
- next/image

---

## Animated Grid Pattern

### Description
A procedural background component that creates animated grid patterns with gradient overlays.

### Location
`components/ui/animated-grid.tsx`

### Props
```typescript
{
  className?: string;
  children?: React.ReactNode;
}
```

### Usage Example
```tsx
import { AnimatedGrid } from "@/components/ui/animated-grid";

<AnimatedGrid className="absolute inset-0">
  <div className="content-here">
    Your content
  </div>
</AnimatedGrid>
```

### Features
- SVG-based grid rendering
- Infinite animation loop
- Gradient overlays with motion
- Customizable through Tailwind classes
- Layered design (grid + gradient)

### Additional Component: GridPattern

```typescript
<GridPattern
  width={40}
  height={40}
  x={0}
  y={0}
  strokeDasharray="0"
  className="stroke-amaranth/20"
/>
```

### Dependencies
- framer-motion

---

## Navbar Component

### Description
A responsive navigation bar with scroll effects and mobile menu.

### Location
`components/Navbar.tsx`

### Features
- Fixed position with scroll-based styling
- Mobile hamburger menu
- Smooth animations on mount
- Active link highlighting
- Gradient logo text
- Call-to-action button

### Navigation Links
- Home (/)
- About (/about)
- Services (/services)
- Portfolio (/portfolio)
- Contact (/contact)

### Responsive Behavior
- Desktop: Horizontal menu
- Mobile: Hamburger menu with slide-down animation

---

## Footer Component

### Description
Comprehensive footer with company information, links, and contact details.

### Location
`components/Footer.tsx`

### Sections
1. Company Info with social links
2. Quick Links
3. Services listing
4. Contact Information
5. Statistics
6. Copyright and legal links

### Features
- 4-column grid layout (responsive)
- Icon integration (Lucide React)
- Hover effects on links
- Statistics display
- Social media icons
- Grain texture effect

---

## Styling System

### Color Palette
```css
amaranth: {
  DEFAULT: "#E52B50",
  dark: "#A31D3A",
  light: "#F47A94",
  50-900: /* Full spectrum */
}
```

### Typography
```css
font-fraunces: /* Headings - Serif */
font-outfit: /* Body - Sans-serif */
```

### Utility Classes
```css
.grain              /* Noise texture overlay */
.noise-bg           /* Grid pattern background */
```

---

## Animation Patterns

### 1. Fade In
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

### 2. Staggered Children
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, delay: index * 0.1 }}
>
```

### 3. Hover Scale
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

### 4. Layout Animation
```tsx
<motion.div layout>
```

---

## Best Practices

### Performance
1. Use `viewport={{ once: true }}` for scroll animations
2. Limit animation complexity on mobile
3. Use CSS animations for simple effects
4. Leverage React Three Fiber's optimization

### Accessibility
1. Maintain WCAG AA contrast ratios
2. Provide aria-labels for interactive elements
3. Support keyboard navigation
4. Respect reduced motion preferences

### Responsive Design
1. Mobile-first approach
2. Test on various screen sizes
3. Use Tailwind breakpoints (sm, md, lg, xl)
4. Flexible grid layouts

### Code Organization
1. Keep components focused and reusable
2. Extract common patterns
3. Use TypeScript for type safety
4. Document complex animations

---

## Customization Guide

### Changing Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  amaranth: {
    DEFAULT: "#YOUR_COLOR",
    // ...
  }
}
```

### Adjusting Animations
Modify duration and delay in motion components:
```typescript
transition={{ duration: 0.8, delay: 0.2 }}
```

### Canvas Effect Colors
Pass RGB values to CanvasRevealEffect:
```typescript
colors={[[R, G, B]]}
```

---

## Troubleshooting

### Canvas Not Rendering
- Ensure Three.js dependencies are installed
- Check browser WebGL support
- Verify container has height

### Animations Jerky
- Reduce animation complexity
- Check for layout thrashing
- Use CSS transforms instead of layout properties

### Mobile Menu Issues
- Verify z-index layering
- Check for overflow hidden on parents
- Test touch events

---

## Future Enhancements

1. **Dark Mode Support**
   - Add theme toggle
   - Define dark color palette
   - Update all components

2. **Advanced Interactions**
   - Parallax scrolling
   - Cursor tracking effects
   - Page transitions

3. **Performance Optimizations**
   - Lazy load heavy components
   - Implement virtual scrolling
   - Optimize image loading

4. **Additional Components**
   - Image gallery lightbox
   - Testimonial carousel
   - Project detail modals

---

For more information, refer to the official documentation:
- [Next.js](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
