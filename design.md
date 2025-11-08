# ePrijava.hr - Visual Design System

## Design Philosophy

### Core Principles
- **Professional Trust**: Clean, authoritative design that conveys reliability and security
- **Croatian Heritage**: Subtle incorporation of Croatian cultural elements without being overtly nationalistic
- **SaaS Modernism**: Contemporary tech aesthetic with focus on functionality and clarity
- **Accessibility First**: High contrast, readable typography, and inclusive design practices

### Color Palette
**Primary Colors:**
- Deep Navy (#1a365d) - Primary brand color, conveys trust and stability
- Clean White (#ffffff) - Background and negative space
- Soft Gray (#f7fafc) - Section backgrounds and subtle separators

**Accent Colors:**
- Croatian Blue (#0055a4) - Links, buttons, and interactive elements
- Warm Gray (#718096) - Secondary text and subtle UI elements
- Success Green (#38a169) - Positive actions and confirmations
- Alert Red (#e53e3e) - Errors and critical actions

**Data Visualization:**
- Muted Blue (#4299e1) - Primary data color
- Light Blue (#bee3f8) - Secondary data color
- Neutral Gray (#e2e8f0) - Background elements

### Typography
**Primary Font**: Inter (Sans-serif)
- Clean, modern, highly readable
- Excellent for both headings and body text
- Strong multilingual support for Croatian characters

**Secondary Font**: Source Serif Pro (Serif)
- Used for emphasis and branding elements
- Adds authority and professionalism

**Hierarchy:**
- H1: 3.5rem (56px) - Hero headlines
- H2: 2.5rem (40px) - Section headers
- H3: 1.875rem (30px) - Subsection headers
- Body: 1rem (16px) - Standard text
- Small: 0.875rem (14px) - Captions and metadata

### Visual Language
**Geometric Precision**: Clean lines, consistent spacing, mathematical proportions
**Subtle Depth**: Minimal shadows and elevation for hierarchy
**Purposeful Motion**: Smooth, meaningful animations that enhance UX
**Content-First**: Design serves the content, not the other way around

## Visual Effects

### Used Libraries
- **Anime.js**: Smooth micro-interactions and element animations
- **ECharts.js**: Interactive data visualizations and charts
- **Splitting.js**: Advanced text effects for headlines
- **Typed.js**: Typewriter effects for dynamic content
- **Splide.js**: Smooth carousels and sliders
- **p5.js**: Creative coding for background elements

### Effect Implementation

#### Header Background Effect
- **Aurora Gradient Flow**: Subtle animated gradient using CSS and Anime.js
- Colors: Deep Navy to Croatian Blue with soft transitions
- Movement: Slow, organic flow that doesn't distract from content

#### Text Effects
- **Typewriter Animation**: Hero headline appears with typing effect
- **Color Cycling**: Key phrases pulse with brand colors
- **Split Letter Animation**: Section headers animate in letter by letter
- **Gradient Text**: Hero text with subtle gradient from navy to blue

#### Interactive Elements
- **3D Hover Lift**: Cards and buttons lift with shadow on hover
- **Glow Effects**: Interactive elements have subtle glow on hover
- **Ripple Animations**: Buttons have material design ripple effects
- **Smooth Transitions**: All state changes use easing curves

#### Data Visualization
- **Animated Charts**: Charts animate in with staggered timing
- **Hover Interactions**: Data points highlight and show details
- **Progress Indicators**: Loading and progress bars with smooth animation
- **Real-time Updates**: Simulated live data with smooth transitions

#### Background Elements
- **Geometric Patterns**: Subtle dot grid pattern in background
- **Floating Shapes**: Minimal geometric shapes that move slowly
- **Parallax Layers**: Subtle depth with multiple background layers
- **Noise Texture**: Very subtle texture to prevent flat appearance

### Animation Principles
- **Performance First**: All animations use transform and opacity
- **Purposeful Motion**: Every animation serves a functional purpose
- **Respectful Timing**: Animations are quick and don't delay user actions
- **Reduced Motion**: Honors user's motion preferences

### Responsive Design
- **Mobile First**: Design starts with mobile and scales up
- **Flexible Grid**: CSS Grid and Flexbox for adaptive layouts
- **Scalable Typography**: Fluid type scale that adapts to screen size
- **Touch Friendly**: Minimum 44px touch targets on mobile